using ProductCatalog.Api.DTOs;

namespace ProductCatalog.Api.Services
{
    public interface IProductService
    {
        Task<IEnumerable<ProductReadDto>> GetAllAsync();
        Task<ProductReadDto> CreateAsync(ProductCreateDto dto);
    }
}