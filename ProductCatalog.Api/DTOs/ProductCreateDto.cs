using System.ComponentModel.DataAnnotations;

namespace ProductCatalog.Api.DTOs
{
    public class ProductCreateDto
    {
        [Required, StringLength(100, MinimumLength = 2)]
        public string Name { get; set; } = default!;

        [Range(0.01, double.MaxValue)]
        public decimal Price { get; set; }

        [Required, StringLength(50)]
        public string Category { get; set; } = default!;
    }
}