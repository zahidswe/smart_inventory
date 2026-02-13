using SmartInventory.Application.DTOs.Common;
using SmartInventory.Application.DTOs.Product;

namespace SmartInventory.Application.Interfaces;

public interface IProductService
{
    Task<ProductDto?> GetByIdAsync(Guid id);
    Task<PaginatedResult<ProductDto>> GetPagedAsync(int pageNumber, int pageSize, string? searchTerm = null);
    Task<ProductDto> CreateAsync(CreateProductDto dto);
    Task<ProductDto?> UpdateAsync(Guid id, UpdateProductDto dto);
    Task<bool> DeleteAsync(Guid id);
    Task<StockStatusDto?> GetStockStatusAsync(Guid id);
}
