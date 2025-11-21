using System.Collections.Generic;
using System.Threading.Tasks;
using TaskApi.Models;

namespace TaskApi.Repositories
{
    public interface ITaskRepository
    {
        Task<List<TaskItem>> GetAllAsync(string? status);
        Task<TaskItem?> GetByIdAsync(int id);
        Task<TaskItem> AddAsync(TaskItem task);
        Task<TaskItem?> UpdateAsync(int id, TaskItem updated);
        Task<bool> DeleteAsync(int id);
    }
}
