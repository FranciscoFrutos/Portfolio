export default function ColumnLayout({ children, numColumns = 1 }) {
    const colsClass = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
}[numColumns] || "lg:grid-cols-1";

    return (
        <section className={`mt-6 grid grid-cols-1 ${colsClass} gap-6`}>{children}</section>
    );
}