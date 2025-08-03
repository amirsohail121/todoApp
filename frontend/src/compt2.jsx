import Item from "./item";
function AddElm({ items }) {
  return (
    <div className="mt-4">
      {items.map((item) => (
        <Item key={item} date={item.tododate} name={item.todolist}></Item>
      ))}
    </div>
  );
}

export default AddElm;
