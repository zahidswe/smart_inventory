using AutoMapper;
using SmartInventory.Application.DTOs.Common;
using SmartInventory.Application.DTOs.Product;
using SmartInventory.Application.Interfaces;
using SmartInventory.Domain.Entities;
using SmartInventory.Domain.Enums;

namespace SmartInventory.Application.Services;

public class ProductService : IProductService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ProductService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ProductDto?> GetByIdAsync(Guid id)
    {
        var product = await _unitOfWork.Products.GetByIdAsync(id);
        return product == null ? null : _mapper.Map<ProductDto>(product);
    }

    public async Task<PaginatedResult<ProductDto>> GetPagedAsync(
        int pageNumber, 
        int pageSize, 
        string? searchTerm = null)
    {
        var (items, totalCount) = await _unitOfWork.Products.GetPagedAsync(
            pageNumber, 
            pageSize, 
            searchTerm);

        return new PaginatedResult<ProductDto>
        {
            Items = _mapper.Map<List<ProductDto>>(items),
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize
        };
    }

    public async Task<ProductDto> CreateAsync(CreateProductDto dto)
    {
        // Check if SKU is unique
        var isUnique = await _unitOfWork.Products.IsSkuUniqueAsync(dto.SKU);
        if (!isUnique)
        {
            throw new InvalidOperationException($"Product with SKU '{dto.SKU}' already exists.");
        }

        // Check if category exists
        var categoryExists = await _unitOfWork.Categories.ExistsAsync(dto.CategoryId);
        if (!categoryExists)
        {
            throw new InvalidOperationException($"Category with ID '{dto.CategoryId}' does not exist.");
        }

        var product = _mapper.Map<Product>(dto);
        product.Id = Guid.NewGuid();
        product.CreatedAt = DateTime.UtcNow;
        product.UpdatedAt = DateTime.UtcNow;

        await _unitOfWork.Products.AddAsync(product);
        await _unitOfWork.SaveChangesAsync();

        return _mapper.Map<ProductDto>(await _unitOfWork.Products.GetByIdAsync(product.Id));
    }

    public async Task<ProductDto?> UpdateAsync(Guid id, UpdateProductDto dto)
    {
        var product = await _unitOfWork.Products.GetByIdAsync(id);
        if (product == null)
        {
            return null;
        }

        // Check if SKU is unique (excluding current product)
        var isUnique = await _unitOfWork.Products.IsSkuUniqueAsync(dto.SKU, id);
        if (!isUnique)
        {
            throw new InvalidOperationException($"Product with SKU '{dto.SKU}' already exists.");
        }

        // Check if category exists
        var categoryExists = await _unitOfWork.Categories.ExistsAsync(dto.CategoryId);
        if (!categoryExists)
        {
            throw new InvalidOperationException($"Category with ID '{dto.CategoryId}' does not exist.");
        }

        _mapper.Map(dto, product);
        product.UpdatedAt = DateTime.UtcNow;

        await _unitOfWork.Products.UpdateAsync(product);
        await _unitOfWork.SaveChangesAsync();

        return _mapper.Map<ProductDto>(await _unitOfWork.Products.GetByIdAsync(id));
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var product = await _unitOfWork.Products.GetByIdAsync(id);
        if (product == null)
        {
            return false;
        }

        await _unitOfWork.Products.DeleteAsync(product);
        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<StockStatusDto?> GetStockStatusAsync(Guid id)
    {
        var product = await _unitOfWork.Products.GetByIdAsync(id);
        if (product == null)
        {
            return null;
        }

        var status = DetermineStockStatus(product);
        
        return new StockStatusDto
        {
            ProductId = product.Id,
            ProductName = product.Name,
            CurrentQuantity = product.Quantity,
            Status = status,
            StatusDescription = GetStatusDescription(status)
        };
    }

    private StockStatus DetermineStockStatus(Product product)
    {
        if (product.Quantity <= product.LowStockAlertQuantity)
        {
            return StockStatus.LOW_STOCK;
        }
        else if (product.Quantity >= product.OverStockAlertQuantity)
        {
            return StockStatus.OVER_STOCK;
        }
        else
        {
            return StockStatus.NORMAL;
        }
    }

    private string GetStatusDescription(StockStatus status)
    {
        return status switch
        {
            StockStatus.LOW_STOCK => "Stock level is below the low stock alert threshold",
            StockStatus.OVER_STOCK => "Stock level is above the over stock alert threshold",
            StockStatus.NORMAL => "Stock level is within normal range",
            _ => "Unknown status"
        };
    }
}
