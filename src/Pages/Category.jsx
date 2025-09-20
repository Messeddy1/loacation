import { AiOutlineAppstoreAdd } from "react-icons/ai";
import { useEffect, useState } from "react";
import { useApi } from "../context/useApi";
import { IoLogoModelS } from "react-icons/io";
import TableLoader from "../components/TableLoader";
import Sidebar from "../components/Sidebar";
import { FiEdit, FiMenu, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import CategoryModal from "../components/CategoryModel";
import toast, { LoaderIcon } from "react-hot-toast";
import Header from "../components/Header";

export default function Category() {
  const { getAll, create, update, remove, loading, error, data } = useApi();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [createLoading, setCreateLoading] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    const fetchData = async () => {
      await getAll("categories");
    };
    fetchData();
  }, []);

  // Delete category
  const handleDelete = async (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this category? All vehicles will be deleted too."
      )
    ) {
      const result = await remove("categories", id);
      if (result.message) {
        toast.success(result.message);
        await getAll("categories");
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  // Save category (create or update)
  const handleSave = async (categoryData) => {
    setCreateLoading(true);
    try {
      if (categoryData.id) {
        // Update
        const res = await update("categories", categoryData.id, categoryData);
        res.message
          ? toast.success(res.message)
          : toast.error("Update failed!");
      } else {
        // Create
        const res = await create("categories", categoryData);
        res.message
          ? toast.success(res.message)
          : toast.error("Create failed!");
      }
      await getAll("categories");
      setIsModalOpen(false);
      setSelectedCategory(null);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading)
    return <TableLoader columns={10} rows={5} title="Categories Loading..." />;

  return (
    <div className="min-h-screen bg-card">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {/* Header */}
      <Header setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto bg-background shadow rounded mt-6 sm:mt-12 py-8 sm:py-10 px-4 sm:px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="sm:text-2xl font-bold flex items-center gap-2">
            Categories {data?.length || 0} <IoLogoModelS />
          </h2>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded hover:bg-primary/80"
          >
            <AiOutlineAppstoreAdd /> Add Category
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-card text-card-foreground rounded-lg">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data && data.length > 0 ? (
                data.map((category) => (
                  <tr
                    key={category.id}
                    className="border-b border-border hover:bg-muted text-center"
                  >
                    <td className="py-2 px-4 text-sm">{category.name}</td>
                    <td className="py-2 px-4 flex gap-2 justify-center">
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsModalOpen(true);
                        }}
                        className="flex-1 text-sm flex items-center justify-center cursor-pointer gap-1 bg-accent text-white rounded p-1 hover:bg-primary"
                      >
                        <FiEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="flex-1 text-sm flex items-center justify-center cursor-pointer gap-1 bg-destructive text-white rounded p-1 hover:bg-chart-1"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="2"
                    className="py-4 text-center text-muted-foreground"
                  >
                    No Categories available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Category Modal */}
        <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          existingCategory={selectedCategory}
          onSave={handleSave}
          error={error}
          createloading={createLoading}
        />
      </main>
    </div>
  );
}
