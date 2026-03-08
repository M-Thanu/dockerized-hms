import { useNavigate } from 'react-router-dom';

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  // If the doctor object is weird, this prevents a white screen crash
  if (!doctor) return <div className="p-4 bg-red-100">Data Error</div>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-2 border-gray-200">
      <div className="flex items-start space-x-4">
        <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center text-3xl flex-shrink-0">
          👨‍⚕️
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800">
            {doctor.full_name || "Doctor"}
          </h3>
          <p className="text-blue-600 font-medium">
            {doctor.qualification || "Specialist"}
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Experience: {doctor.experience_years || doctor.experience}
          </p>
        </div>
      </div>
      <button
        onClick={() => navigate(`/booking/${doctor.doctor_id}`, { state: { doctor } })}
        className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-bold"
      >
        Book Appointment
      </button>
    </div>
  );
}

export default DoctorCard;