function Random() {
  let randomNo = Math.random() * 100;

  return (
    <h1 style={{ backgroundColor: "#776691" }}>
      Random Number is: {Math.round(randomNo)}
    </h1>
  );
}

export default Random;