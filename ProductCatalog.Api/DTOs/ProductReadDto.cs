namespace ProductCatalog.Api.DTOs
{
    public class ProductReadDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = default!;
        public decimal Price { get; set; }
        public string Category { get; set; } = default!;
    }
}