import { useEffect, useState } from "react";
import { getShoes } from "../services/shoes.service";
import { getBrands } from "../services/brands.service";
import ShoeCard from "../components/shoes/ShoeCard";
import ShoeFilters from "../components/shoes/ShoeFilters";

function Shoes() {
  const [shoes, setShoes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [filters, setFilters] = useState({
    brand: "",
    discipline: "",
    terrain: "",
    useType: "",
  });

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await getBrands();
        setBrands(data);
      } catch (error) {
        console.error("Error al cargar marcas:", error);
      }
    };

    fetchBrands();
  }, []);

  useEffect(() => {
    const fetchShoes = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const cleanedFilters = Object.fromEntries(
          Object.entries(filters).filter(([, value]) => value !== "")
        );

        const data = await getShoes(cleanedFilters);
        setShoes(data);
      } catch (error) {
        setErrorMessage("No se pudieron cargar las zapatillas");
      } finally {
        setIsLoading(false);
      }
    };

    fetchShoes();
  }, [filters]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      brand: "",
      discipline: "",
      terrain: "",
      useType: "",
    });
  };

  return (
    <main className="main-container page-section">
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ marginBottom: "12px" }}>Catálogo de zapatillas</h1>
        <p style={{ maxWidth: "760px", color: "var(--color-muted)" }}>
          Descubre zapatillas de running según marca, disciplina, terreno y tipo
          de uso. Encuentra modelos para entrenamiento diario, competición o
          trail.
        </p>
      </header>

      <ShoeFilters
        filters={filters}
        brands={brands}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {isLoading && (
        <p style={{ padding: "12px 0" }}>Cargando zapatillas...</p>
      )}

      {errorMessage && (
        <p style={{ color: "var(--color-danger)", padding: "12px 0" }}>
          {errorMessage}
        </p>
      )}

      {!isLoading && !errorMessage && shoes.length === 0 && (
        <p style={{ padding: "12px 0" }}>
          No se han encontrado zapatillas con esos filtros.
        </p>
      )}

      {!isLoading && !errorMessage && shoes.length > 0 && (
        <>
          <p style={{ marginBottom: "20px", color: "var(--color-muted)" }}>
            Mostrando {shoes.length} zapatillas
          </p>

          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {shoes.map((shoe) => (
              <ShoeCard key={shoe._id} shoe={shoe} />
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default Shoes;