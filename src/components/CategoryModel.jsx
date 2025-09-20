import { useState, useEffect } from "react";
import { LoaderIcon } from "react-hot-toast";

export default function CategoryModal({
  isOpen,
  onClose,
  existingCategory = null,
  error,
  onSave,
  createloading = false,
}) {
  const [category, setCategory] = useState({
    id: "",
    name: "",
  });

  // Load data when editing
  useEffect(() => {
    if (existingCategory) {
      setCategory({
        id: existingCategory.id || "",
        name: existingCategory.name || "",
      });
    } else {
      setCategory({ id: "", name: "" });
    }
  }, [existingCategory, isOpen]);

  const handleChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(category);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-md p-6 text-start">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
          {category.id ? "Update Category" : "Add Category"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name of Category
            </label>
            <input
              type="text"
              placeholder="Luxury"
              name="name"
              value={category.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            {error && error.name && (
              <p className="text-red-500 text-xs mt-1">{error.name}</p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-secondary rounded-lg text-foreground hover:text-background hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              disabled={createloading}
              type="submit"
              className={
                createloading
                  ? "px-6 py-3 border border-secondary rounded-lg text-foreground"
                  : "px-6 py-3 border border-primary rounded-lg text-foreground hover:text-background hover:bg-primary"
              }
            >
              {createloading ? (
                <LoaderIcon />
              ) : category.id ? (
                "Update Category"
              ) : (
                "Create Category"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
