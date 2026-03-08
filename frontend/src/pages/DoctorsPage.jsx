import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { getDoctorsByCategory } from '../api';
import DoctorCard from '../components/DoctorCard';

function DoctorsPage() {
  const { categoryId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const categoryName = location.state?.categoryName || 'Doctors';

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await getDoctorsByCategory(categoryId);
        
        // YOUR LOG SHOWS: { data: Array(2) }
        // So we MUST use res.data to get the array
        console.log("Setting state to:", res.data);
        setDoctors(res.data || []); 

      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [categoryId]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <button onClick={() => navigate('/')} className="mb-4 text-blue-100 flex items-center">
            ← Back
          </button>
          <h1 className="text-3xl font-bold">{categoryName} Doctors</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* If doctors is an array, this will show the cards */}
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.doctor_id} doctor={doctor} />
            ))}
          </div>
        )}
        
        {!loading && doctors.length === 0 && (
          <p className="text-center">No doctors found for this category.</p>
        )}
      </div>
    </div>
  );
}

export default DoctorsPage;