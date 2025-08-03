let Item = ({ date, name }) => {
  return (
    <div className="row justify-content-md-center mt-4">
      <div className="col-3 ">
        <h5 className="text-start">{name}</h5>
      </div>
      <div className="col-3">
        <h5 className="text-start">{date}</h5>
      </div>
      <div className="col col-lg-2">
        <button type="button" className="btn btn-danger px-5 w-100">
          Delete
        </button>
      </div>
    </div>
  );
};
export default Item;
