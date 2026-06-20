let CurrentTime = () => {
  let time = new Date();

  return (
    <p className="lead">
      This is the current time: {time.toLocaleDateString()} -{" "}
      {time.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
      })}
    </p>
  );
};


export default CurrentTime;