using SmartInventory.Domain.Common;

namespace SmartInventory.Domain.Entities;

public class Category : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    
    // Navigation property
    public ICollection<Product> Products { get; set; } = new List<Product>();
}
