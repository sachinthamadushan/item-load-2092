import "./App.css";

const Image = () => {
  return (
    <img
      src="https://simshomekitchen.com/wp-content/uploads/2024/04/buldak-noodle.jpg"
      alt="Image Not Found"
      className="card-img-top"
      height={"200px"}
    />
  );
};

const Title = ({ title }) => {
  return <h5 className="fw-bold font-segoe">{title}</h5>;
};

const Descrition = ({ description }) => {
  return <p className="fw-light font-segoe">{description}</p>;
};

const Price = ({ price }) => {
  return <p className="h4">{price}</p>;
};

const Item = () => {
  return (
    <div className="card shadow" style={{ width: "15rem"}}>
      <Image />
      <div className="row px-2 mb-2 mt-1">
        <Title title="Buldak Noodle" />
        <Descrition description="Best Noodle in the World, 
        Buldak Noodle" />
        <Price price="$5.99" />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="container mt-4">
      <Item />
    </div>
  );
};

export default App;
