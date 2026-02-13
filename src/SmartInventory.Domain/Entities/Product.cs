using SmartInventory.Domain.Common;

namespace SmartInventory.Domain.Entities;

public class Product : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string SKU { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Quantity { get; set; }
    public int LowStockAlertQuantity { get; set; }
    public int OverStockAlertQuantity { get; set; }
    public Guid CategoryId { get; set; }
    
    // Navigation property
    public Category Category { get; set; } = null!;
}
