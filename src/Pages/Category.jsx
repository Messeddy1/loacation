import { AiOutlineAppstoreAdd } from "react-icons/ai";
import { useEffect, useState } from "react";
import { useApi } from "../context/useApi";
import { IoLogoModelS } from "react-icons/io";
import TableLoader from "../components/TableLoader";
import Sidebar from "../components/Sidebar";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import CategoryModal from "../components/CategoryModel";
import toast from "react-hot-toast";
import Header from "../components/Header";

export default function Category() {
  const { getAll, create, update, remove, loading, error, data } = useApi();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [createLoading, setCreateLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => await getAll("categories");
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      const result = await remove("categories", id);
      if (result.message) {
        toast.success(result.message);
        await getAll("categories");
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  const handleSave = async (categoryData) => {
    setCreateLoading(true);
    try {
      if (categoryData.id) {
        const res = await update("categories", categoryData.id, categoryData);
        res.message
          ? toast.success(res.message)
          : toast.error("Update failed!");
      } else {
        const res = await create("categories", categoryData);
        res.message
          ? toast.success(res.message)
          : toast.error("Create failed!");
      }
      await getAll("categories");
      setIsModalOpen(false);
      setSelectedCategory(null);
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading)
    return <TableLoader columns={5} rows={5} title="Categories Loading..." />;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header setSidebarOpen={setSidebarOpen} />

      <main className="max-w-6xl mx-auto mt-6 sm:mt-12 px-4 sm:px-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
            Categories ({data?.length || 0}) <IoLogoModelS />
          </h2>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded hover:bg-primary/80 transition"
          >
            <AiOutlineAppstoreAdd /> Add Category
          </button>
        </div>

        <div className="overflow-x-auto bg-card rounded-md shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-primary text-primary-foreground text-left text-xs sm:text-sm">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data && data.length > 0 ? (
                data.map((category, idx) => (
                  <tr
                    key={category.id}
                    className={`odd:bg-muted/40 even:bg-muted hover:bg-accent transition`}
                  >
                    <td className="px-4 py-3 text-sm font-medium">
                      {category.name}
                    </td>
                    <td className="px-4 py-3 flex gap-2 justify-center">
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsModalOpen(true);
                        }}
                        className="flex-1 text-sm flex items-center justify-center gap-1 bg-accent text-white rounded px-3 py-1 hover:bg-primary transition"
                      >
                        <FiEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="flex-1 text-sm flex items-center justify-center gap-1 bg-destructive text-white rounded px-3 py-1 hover:bg-red-700 transition"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center py-6 text-gray-500">
                    No Categories available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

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
