import ProductsPage from "./pages/ProductsPage";
function App() {
  return (
    <div className="flex space-y-2 lg:flex-row flex-col gap-x-4 bg-gray-50 p-6 w-full min-h-screen items-start justify-center">
      <ProductsPage />
    </div>
  );
}

export default App;
