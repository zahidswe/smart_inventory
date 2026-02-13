using Microsoft.EntityFrameworkCore;
using SmartInventory.Domain.Entities;
using SmartInventory.Domain.Common;

namespace SmartInventory.Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Product> Products { get; set; }
    public DbSet<Category> Categories { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Product configuration
        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(150);
            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.SKU).IsRequired().HasMaxLength(50);
            entity.HasIndex(e => e.SKU).IsUnique();
            entity.Property(e => e.Price).HasColumnType("decimal(18,2)");
            
            entity.HasOne(e => e.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(e => e.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        // Category configuration
        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Description).HasMaxLength(500);
        });

        // Seed data
        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        var category1Id = Guid.Parse("11111111-1111-1111-1111-111111111111");
        var category2Id = Guid.Parse("22222222-2222-2222-2222-222222222222");
        var category3Id = Guid.Parse("33333333-3333-3333-3333-333333333333");
        
        var seedDate = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<Category>().HasData(
            new Category
            {
                Id = category1Id,
                Name = "Electronics",
                Description = "Electronic devices and accessories",
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            },
            new Category
            {
                Id = category2Id,
                Name = "Clothing",
                Description = "Apparel and fashion items",
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            },
            new Category
            {
                Id = category3Id,
                Name = "Books",
                Description = "Physical and digital books",
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            }
        );

        modelBuilder.Entity<Product>().HasData(
            new Product
            {
                Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
                Name = "Laptop Dell XPS 15",
                Description = "High-performance laptop with 15-inch display",
                SKU = "DELL-XPS-15-2024",
                Price = 1499.99m,
                Quantity = 25,
                LowStockAlertQuantity = 10,
                OverStockAlertQuantity = 100,
                CategoryId = category1Id,
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            },
            new Product
            {
                Id = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"),
                Name = "Wireless Mouse Logitech",
                Description = "Ergonomic wireless mouse",
                SKU = "LOGI-MOUSE-WL-001",
                Price = 29.99m,
                Quantity = 5,
                LowStockAlertQuantity = 15,
                OverStockAlertQuantity = 200,
                CategoryId = category1Id,
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            },
            new Product
            {
                Id = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc"),
                Name = "T-Shirt Cotton Blue",
                Description = "Comfortable cotton t-shirt in blue",
                SKU = "SHIRT-COTTON-BLUE-M",
                Price = 19.99m,
                Quantity = 150,
                LowStockAlertQuantity = 20,
                OverStockAlertQuantity = 100,
                CategoryId = category2Id,
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            },
            new Product
            {
                Id = Guid.Parse("dddddddd-dddd-dddd-dddd-dddddddddddd"),
                Name = "Clean Code by Robert Martin",
                Description = "A handbook of agile software craftsmanship",
                SKU = "BOOK-CLEANCODE-001",
                Price = 42.99m,
                Quantity = 45,
                LowStockAlertQuantity = 10,
                OverStockAlertQuantity = 80,
                CategoryId = category3Id,
                CreatedAt = seedDate,
                UpdatedAt = seedDate
            }
        );
    }
}
