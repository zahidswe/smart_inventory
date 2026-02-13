using SmartInventory.Domain.Entities;

namespace SmartInventory.Application.Interfaces;

public interface ICategoryRepository : IRepository<Category>
{
    Task<bool> ExistsAsync(Guid id);
    Task<(IEnumerable<Category> Items, int TotalCount)> GetPagedAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm = null);
}
