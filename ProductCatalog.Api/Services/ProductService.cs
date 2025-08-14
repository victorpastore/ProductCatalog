using ProductCatalog.Api.DTOs;
using ProductCatalog.Api.Models;
using ProductCatalog.Api.Repositories;

namespace ProductCatalog.Api.Services
{
    // SRP: service trata regras/mapeamento; repository trata persistência.
    // DIP: depende da abstração IProductRepository.
    public class ProductService : IProductService
    {
        private readonly IProductRepository _repo;

        public ProductService(IProductRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<ProductReadDto>> GetAllAsync()
        {
            var products = await _repo.GetAllAsync();
            return products.Select(p => new ProductReadDto
            {
                Id = p.Id,
                Name = p.Name,
                Price = p.Price,
                Category = p.Category
            });
        }

        public async Task<ProductReadDto> CreateAsync(ProductCreateDto dto)
        {
            var entity = new Product
            {
                Name = dto.Name.Trim(),
                Price = dto.Price,
                Category = dto.Category.Trim()
            };

            var created = await _repo.AddAsync(entity);

            return new ProductReadDto
            {
                Id = created.Id,
                Name = created.Name,
                Price = created.Price,
                Category = created.Category
            };
        }
    }
}