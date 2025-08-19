import { doctors } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export const TopDoctors = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Doctors to Book</h1>
      <p className="sm:w-1/3 text-center text-sm">Simply browse through our extensive list of trusted doctors.</p>

<div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0 max-w-[400px]  mx-auto sm:max-w-full">
        {
          doctors.slice(0, 10).map((item, index) => (
      <div
        key={index}
className="border-[1px] border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300 w-full shadow-sm bg-white"
      >
       <Link to={`/appointment/${item._id}`}>
  <img
    className="w-full sm:max-h-[200px] h-52 object-contain hover:scale-105 transition-transform bg-[#EAEFFF] duration-500"
    src={item.image}
    alt={item.name}
  />
</Link>


        <div className="p-3">
          <div className="flex items-center gap-2 text-sm text-green-500 mb-1 justify-center">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
            <p>Available</p>
          </div>
          <p className="text-gray-900 text-base font-medium text-center">{item.name}</p>
          <p className="text-gray-600 text-sm text-center">{item.speciality}</p>
        </div>
      </div>
    ))
  }
      </div>
      
<button onClick={()=> navigate("/doctors")} className="bg-[#EAEFFF] text-gray-600 px-12 py-3 rounded-full mt-10">more</button>
    </div>
  );
};
