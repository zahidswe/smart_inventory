using SmartInventory.Application.DTOs.Category;
using SmartInventory.Application.DTOs.Common;

namespace SmartInventory.Application.Interfaces;

public interface ICategoryService
{
    Task<CategoryDto?> GetByIdAsync(Guid id);
    Task<IEnumerable<CategoryDto>> GetAllAsync();
    Task<PaginatedResult<CategoryDto>> GetPagedAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm = null);
    Task<CategoryDto> CreateAsync(CreateCategoryDto dto);
    Task<CategoryDto?> UpdateAsync(Guid id, UpdateCategoryDto dto);
    Task<bool> DeleteAsync(Guid id);
}
