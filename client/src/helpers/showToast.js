export function showToast(message, type = 'info') {
  // Simple toast notification - you can replace with your preferred toast library
  console.log(`[${type.toUpperCase()}] ${message}`);
  
  // Optional: Use browser's native notification or a library like react-toastify
  if (typeof window !== 'undefined') {
    alert(message); // Replace with proper toast library
  }
}
