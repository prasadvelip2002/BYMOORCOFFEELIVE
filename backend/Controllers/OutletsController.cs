using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OutletsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public OutletsController(AppDbContext db)
        {
            _db = db;
        }

        // GET: /api/outlets?state=Karnataka&city=Bengaluru
        [HttpGet]
        public async Task<IActionResult> GetOutlets([FromQuery] string? state, [FromQuery] string? city)
        {
            var query = _db.StoreOutlets.Where(o => o.IsActive);

            if (!string.IsNullOrWhiteSpace(state) && state != "all")
            {
                query = query.Where(o => o.State.ToLower() == state.ToLower());
            }

            if (!string.IsNullOrWhiteSpace(city) && city != "all")
            {
                query = query.Where(o => o.City.ToLower().Contains(city.ToLower()));
            }

            var outlets = await query.OrderBy(o => o.State).ThenBy(o => o.City).ToListAsync();
            return Ok(outlets);
        }
    }
}
