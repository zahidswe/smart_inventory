using SmartInventory.Domain.Enums;

namespace SmartInventory.Application.DTOs.Product;

public class StockStatusDto
{
    public Guid ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public int CurrentQuantity { get; set; }
    public StockStatus Status { get; set; }
    public string StatusDescription { get; set; } = string.Empty;
}
