import { useNavigate } from "react-router-dom";
import NoteBox from "../../components/Commons/NoteBox";

const Home = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    console.log("Đang xử lý dữ liệu...");
    navigate("/about");
  };

  return (
    <div>
      <NoteBox />
    </div>
  );
};

export default Home;
