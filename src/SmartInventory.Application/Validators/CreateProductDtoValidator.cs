using FluentValidation;
using SmartInventory.Application.DTOs.Product;

namespace SmartInventory.Application.Validators;

public class CreateProductDtoValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required")
            .MaximumLength(150).WithMessage("Name must not exceed 150 characters");

        RuleFor(x => x.Description)
            .MaximumLength(500).WithMessage("Description must not exceed 500 characters");

        RuleFor(x => x.SKU)
            .NotEmpty().WithMessage("SKU is required");

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Price must be greater than 0");

        RuleFor(x => x.Quantity)
            .GreaterThanOrEqualTo(0).WithMessage("Quantity must be greater than or equal to 0");

        RuleFor(x => x.LowStockAlertQuantity)
            .GreaterThanOrEqualTo(0).WithMessage("Low stock alert quantity must be greater than or equal to 0");

        RuleFor(x => x.OverStockAlertQuantity)
            .GreaterThan(0).WithMessage("Over stock alert quantity must be greater than 0")
            .GreaterThan(x => x.LowStockAlertQuantity)
            .WithMessage("Over stock alert quantity must be greater than low stock alert quantity");

        RuleFor(x => x.CategoryId)
            .NotEmpty().WithMessage("Category ID is required");
    }
}
