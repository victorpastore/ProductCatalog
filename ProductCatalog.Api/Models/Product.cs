using System.ComponentModel.DataAnnotations;

namespace ProductCatalog.Api.Models
{
    public class Product
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required, StringLength(100, MinimumLength = 2)]
        public string Name { get; set; } = default!;

        [Range(0.01, double.MaxValue)]
        public decimal Price { get; set; }

        [Required, StringLength(50)]
        public string Category { get; set; } = default!;
    }
}