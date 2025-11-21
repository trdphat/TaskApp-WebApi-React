using Microsoft.AspNetCore.Mvc;
using TaskApi.Models;
using TaskApi.Repositories;

namespace TaskApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
            private readonly ITaskRepository _repo;

            public TasksController(ITaskRepository repo)
            {
                _repo = repo;
            }

     
            [HttpGet]
            public async Task<ActionResult<IEnumerable<TaskItem>>> GetAll([FromQuery] string? status = "All")
            {
                var tasks = await _repo.GetAllAsync(status);
                return Ok(tasks);
            }

    
            [HttpGet("{id}")]
            public async Task<ActionResult<TaskItem>> GetById(int id)
            {
                var task = await _repo.GetByIdAsync(id);
                if (task == null) return NotFound();
                return Ok(task);
            }

        
            [HttpPost]
            public async Task<ActionResult<TaskItem>> Create(TaskItem task)
            {
                if (string.IsNullOrWhiteSpace(task.Title))
                    return BadRequest("Title is required");

                if (string.IsNullOrEmpty(task.Status))
                    task.Status = "Doing";

                var created = await _repo.AddAsync(task);
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }

        
            [HttpPut("{id}")]
            public async Task<ActionResult<TaskItem>> Update(int id, TaskItem updated)
            {
                var result = await _repo.UpdateAsync(id, updated);
                if (result == null) return NotFound();
                return Ok(result);
            }

            
            [HttpDelete("{id}")]
            public async Task<IActionResult> Delete(int id)
            {
                var ok = await _repo.DeleteAsync(id);
                if (!ok) return NotFound();
                return NoContent();
            }
    }
}
