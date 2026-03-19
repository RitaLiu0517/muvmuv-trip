import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useTrips } from '../store/TripContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export default function Home() {
  const { trips, addTrip } = useTrips();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title || !startDate || !endDate) return;
    
    if (new Date(endDate) < new Date(startDate)) {
      alert("🐾 結束日期不能早於開始日期喔！");
      return;
    }

    const newTrip = addTrip({ title, startDate, endDate });
    setIsModalOpen(false);
    navigate(`/trip/${newTrip.id}`);
  };

  return (
    <div className="flex flex-col h-full animate-[fade-in_0.5s_both]">
      <section className="mb-8">
        <h2 className="text-2xl font-extrabold text-muv-brown mb-1.5 flex items-center gap-2">
          早安，準備好旅行了嗎？
        </h2>
        <p className="text-muv-brown/60 font-medium">看來有新的冒險在等著我們！🐾</p>
      </section>

      {trips.length === 0 ? (
        <section className="flex-1 flex flex-col items-center justify-center mt-4 pb-20">
          <div className="w-32 h-32 bg-white shadow-xl shadow-muv-orange/5 rounded-full flex items-center justify-center mb-6 relative">
            <MapPin size={48} className="text-muv-orange relative z-10" strokeWidth={2.5} />
            <div className="absolute inset-0 bg-muv-orange/10 rounded-full animate-ping opacity-50 duration-1000"></div>
          </div>
          <h3 className="text-xl font-bold mb-3 text-muv-brown">還沒有任何旅程</h3>
          <p className="text-center text-muv-brown/60 mb-8 max-w-[260px] leading-relaxed">
            快來建立你的第一趟旅程，和 Muvmuv 一起創造美好回憶吧！
          </p>
          <Button size="lg" className="w-full shadow-muv-orange/40 hover:-translate-y-1 hover:shadow-xl transition-all gap-2 tracking-wide" onClick={() => setIsModalOpen(true)}>
            <Plus size={22} />
            新增旅程
          </Button>
        </section>
      ) : (
        <section className="flex-1 flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-extrabold text-muv-brown">即將出發</h3>
            <Button variant="ghost" size="sm" className="text-muv-orange hover:bg-muv-orange/10" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} className="mr-1" /> 新增
            </Button>
          </div>
          
          <div className="flex flex-col gap-4 pb-20">
            {trips.map(trip => (
              <Card 
                key={trip.id} 
                className="group cursor-pointer hover:border-muv-orange/40 hover:shadow-lg transition-all active:scale-[0.98] overflow-hidden relative"
                onClick={() => navigate(`/trip/${trip.id}`)}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-muv-orange/10 via-muv-pink/5 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform duration-500 group-hover:scale-110"></div>
                
                <h4 className="text-lg font-bold text-muv-brown mb-2.5 relative z-10 pr-6">{trip.title}</h4>
                <div className="flex items-center text-sm font-semibold text-muv-brown/60 gap-2 relative z-10">
                  <span className="p-1 bg-muv-bg rounded-md"><Calendar size={14} className="text-muv-orange" /></span>
                  {trip.startDate} - {trip.endDate}
                </div>
                <div className="absolute bottom-5 right-5 text-muv-orange opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <ArrowRight size={20} strokeWidth={2.5} />
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-muv-brown/30 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-[32px] rounded-b-none sm:rounded-[32px] p-7 shadow-2xl animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300">
            <div className="w-12 h-1.5 bg-muv-brown/10 rounded-full mx-auto mb-6 sm:hidden"></div>
            <h3 className="text-2xl font-extrabold text-muv-brown mb-6 flex items-center gap-2">
              建立新旅程 <span className="text-muv-orange">✈️</span>
            </h3>
            
            <form onSubmit={handleCreate} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-bold text-muv-brown/80 mb-2">旅程名稱</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  placeholder="例如：日本東京五日遊"
                  className="w-full bg-muv-bg/80 border-2 border-muv-brown/10 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-bold text-muv-brown placeholder-muv-brown/30"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>
              
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-bold text-muv-brown/80 mb-2">出發日期</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-muv-bg/80 border-2 border-muv-brown/10 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-bold text-muv-brown"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold text-muv-brown/80 mb-2">回程日期</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-muv-bg/80 border-2 border-muv-brown/10 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-bold text-muv-brown"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <Button type="button" variant="ghost" className="flex-1" onClick={() => setIsModalOpen(false)}>
                  取消
                </Button>
                <Button type="submit" className="flex-1">
                  出發囉！
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
