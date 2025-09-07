export default function ItemListContainer({ greeting }) {
  return (
    <div style={styles.container}>
      <h2>{greeting}</h2>
      <p>¡Explora nuestras distintas presentaciones de miel 100% natural!</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
};
