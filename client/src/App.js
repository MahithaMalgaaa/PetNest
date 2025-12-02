import React, { useState, useEffect } from 'react';
import { Search, Heart, X, Mail, MapPin } from 'lucide-react';

// --- COMPONENTS ---

const Header = ({ view, setView, favCount }) => (
  <header className="bg-orange-600 text-white shadow-md sticky top-0 z-10">
    <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
      <div className="text-2xl font-bold flex items-center gap-2 cursor-pointer mb-4 md:mb-0" onClick={() => setView('home')}>
        <span>🐾</span><span>PetNest</span>
      </div>
      <nav>
        <ul className="flex space-x-6 items-center">
          <li className={`cursor-pointer hover:text-orange-200 ${view === 'home' ? 'underline font-bold' : ''}`} onClick={() => setView('home')}>Find a Pet</li>
          <li className={`cursor-pointer hover:text-orange-200 ${view === 'give' ? 'underline font-bold' : ''}`} onClick={() => setView('give')}>Rehome Pet</li>
          <li className={`cursor-pointer hover:text-orange-200 flex items-center gap-1 ${view === 'favorites' ? 'underline font-bold' : ''}`} onClick={() => setView('favorites')}>
            Favorites {favCount > 0 && <span className="bg-white text-orange-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">{favCount}</span>}
          </li>
        </ul>
      </nav>
    </div>
  </header>
);

const PetCard = ({ pet, isFav, toggleFav, openDetail }) => (
  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 flex flex-col h-full animate-fade-in">
    <div className="h-48 bg-gray-200 relative shrink-0">
      <img 
        src={pet.img || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=500"} 
        alt={pet.name} 
        className="w-full h-full object-cover cursor-pointer" 
        onClick={() => openDetail(pet)} 
      />
      <button onClick={(e) => { e.stopPropagation(); toggleFav(pet._id); }} className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:bg-gray-100">
        <Heart size={20} className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"} />
      </button>
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
        <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-semibold">{pet.type}</span>
      </div>
      <p className="text-gray-600 text-sm mb-1">{pet.breed}</p>
      <div className="flex items-center text-gray-500 text-xs mb-4"><MapPin size={12} className="mr-1" /> {pet.location}, Hyd</div>
      <button onClick={() => openDetail(pet)} className="mt-auto w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 text-sm font-medium">View Details</button>
    </div>
  </div>
);

const GivePetForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({ name: '', type: 'Dog', breed: '', age: '', fee: '', location: '', img: '', story: '', ownerEmail: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = { 
      ...formData, 
      img: formData.img || 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=500', 
      location: formData.location || 'Hyderabad', 
      fee: formData.fee ? `₹${formData.fee}` : 'Free' 
    };
    onSubmit(finalData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-center">Rehome a Pet</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Pet Name" className="w-full p-2 border rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <select className="p-2 border rounded" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}><option>Dog</option><option>Cat</option><option>Bird</option><option>Rabbit</option></select>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <input required placeholder="Breed" className="p-2 border rounded" value={formData.breed} onChange={e => setFormData({...formData, breed: e.target.value})} />
           <input required placeholder="Age" className="p-2 border rounded" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
        </div>
        <input required placeholder="Location (e.g. Banjara Hills)" className="w-full p-2 border rounded" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Fee (Leave empty for Free)" className="p-2 border rounded" value={formData.fee} onChange={e => setFormData({...formData, fee: e.target.value})} />
            <input required type="email" placeholder="Your Email" className="w-full p-2 border rounded" value={formData.ownerEmail} onChange={e => setFormData({...formData, ownerEmail: e.target.value})} />
        </div>
        <input type="url" placeholder="Image URL (Optional)" className="w-full p-2 border rounded" value={formData.img} onChange={e => setFormData({...formData, img: e.target.value})} />
        <textarea required placeholder="Story" rows="3" className="w-full p-2 border rounded" value={formData.story} onChange={e => setFormData({...formData, story: e.target.value})} />
        <button type="submit" className="w-full bg-orange-600 text-white p-3 rounded font-bold hover:bg-orange-700 transition-colors">List Pet</button>
      </form>
    </div>
  );
};

const PetModal = ({ pet, close, toggleFav, isFav }) => {
  if (!pet) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 relative animate-fade-in">
        <button onClick={close} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"><X /></button>
        <h2 className="text-2xl font-bold">{pet.name}</h2>
        <p className="text-gray-500 mb-4">{pet.breed} • {pet.age} • {pet.location}</p>
        <p className="mb-6 bg-orange-50 p-3 rounded text-orange-900 border border-orange-100">{pet.story}</p>
        <div className="flex gap-2">
            <a href={`mailto:${pet.ownerEmail}?subject=Adoption Inquiry for ${pet.name}`} className="flex-1 bg-green-600 text-white py-2 rounded text-center font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"><Mail size={18}/> Contact Owner</a>
            <button onClick={() => toggleFav(pet._id)} className={`border p-2 rounded transition-colors ${isFav ? 'bg-red-50 border-red-200' : 'hover:bg-gray-50'}`}>
                <Heart className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"} />
            </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [view, setView] = useState('home');
  const [pets, setPets] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Fetch pets from Backend
  useEffect(() => {
    fetch('http://localhost:5000/api/pets')
      .then(res => res.json())
      .then(data => {
        setPets(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching pets:", err);
        setLoading(false);
      });
  }, []);

  // 2. Add Pet to Backend
  const handleAddPet = (petData) => {
    fetch('http://localhost:5000/api/pets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(petData)
    })
    .then(res => res.json())
    .then(newPet => {
      setPets([newPet, ...pets]);
      setView('home');
      alert('Success! Pet saved to MongoDB.');
    })
    .catch(err => alert("Error connecting to server. Is the backend running?"));
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  };

  const filteredPets = pets.filter(pet => 
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    pet.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header view={view} setView={setView} favCount={favorites.length} />
      <main className="container mx-auto px-4 py-8">
        {view === 'home' && (
          <>
            <div className="mb-6 relative">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <input type="text" placeholder="Search pets..." className="w-full pl-10 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500" onChange={e => setSearchTerm(e.target.value)} />
            </div>
            {loading ? <div className="text-center p-10">Loading pets from MongoDB...</div> : (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredPets.length > 0 ? filteredPets.map(pet => (
                  <PetCard key={pet._id} pet={pet} isFav={favorites.includes(pet._id)} toggleFav={toggleFavorite} openDetail={setSelectedPet} />
                )) : <div className="col-span-4 text-center">No pets found. Add one!</div>}
              </div>
            )}
          </>
        )}
        {view === 'give' && <GivePetForm onSubmit={handleAddPet} />}
        {view === 'favorites' && (
           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {pets.filter(p => favorites.includes(p._id)).map(pet => (
               <PetCard key={pet._id} pet={pet} isFav={true} toggleFav={toggleFavorite} openDetail={setSelectedPet} />
             ))}
           </div>
        )}
      </main>
      {selectedPet && <PetModal pet={selectedPet} close={() => setSelectedPet(null)} isFav={favorites.includes(selectedPet._id)} toggleFav={toggleFavorite} />}
    </div>
  );
}