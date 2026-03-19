import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ChevronLeft, Plus, MapPin, Receipt, Utensils, Shirt, Home, CarFront, Trash2 } from 'lucide-react';
import { useTrips } from '../store/TripContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const CATEGORY_ICONS = {
  food: <Utensils size={18} />,
  clothing: <Shirt size={18} />,
  housing: <Home size={18} />,
  transport: <CarFront size={18} />
};

const CATEGORY_LABELS = {
  food: '飲食',
  clothing: '衣物/購物',
  housing: '住宿',
  transport: '交通'
};

export default function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTrip, addEventToDay, deleteEventFromDay } = useTrips();
  const trip = getTrip(id);
  
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [time, setTime] = useState('10:00');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food'); 

  if (!trip) {
    return (
      <div className="flex flex-col items-center justify-center p-10 h-full text-center animate-[fade-in_0.5s]">
        <h2 className="text-xl font-bold text-muv-brown mb-4">找不到此旅程 🐾</h2>
        <Button onClick={() => navigate('/')}>回首頁</Button>
      </div>
    );
  }

  const activeDay = trip.days[activeDayIndex];

  // Calculate expenses
  const dayTotal = activeDay.events.reduce((sum, ev) => sum + (Number(ev.expense?.amount) || 0), 0);
  const tripTotal = trip.days.reduce((tripSum, day) => 
    tripSum + day.events.reduce((daySum, ev) => daySum + (Number(ev.expense?.amount) || 0), 0)
  , 0);

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!title || !time) return;

    addEventToDay(trip.id, activeDay.date, {
      time,
      title,
      note,
      expense: amount ? { amount: Number(amount), category } : null
    });

    setTime('10:00');
    setTitle('');
    setNote('');
    setAmount('');
    setCategory('food');
    setIsModalOpen(false);
  };

  const handleDeleteEvent = (eventId) => {
    if(confirm('確定要刪除這個行程嗎？🐾')) {
      deleteEventFromDay(trip.id, activeDay.date, eventId);
    }
  };

  return (
    <div className="flex flex-col h-full animate-[fade-in_0.3s_both] relative">
      {/* Sticky Top Bar */}
      <div className="-mx-5 -mt-6 px-5 py-4 bg-white/85 backdrop-blur-xl sticky top-[68px] z-40 mb-4 flex justify-between items-center shadow-[0_4px_10px_-4px_rgba(0,0,0,0.02)] border-b border-muv-orange/5 transition-all">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-muv-orange/10 rounded-full transition-colors -ml-3 text-muv-brown/70 hover:text-muv-orange group"
          >
            <ChevronLeft size={24} className="group-active:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h2 className="text-lg font-extrabold text-muv-brown line-clamp-1 max-w-[150px] sm:max-w-xs">{trip.title}</h2>
            <p className="text-[11px] font-bold text-muv-brown/50 bg-muv-brown/5 inline-block px-1.5 py-0.5 rounded uppercase mt-0.5 tracking-widest">{trip.startDate.replace(/-/g,'/')} - {trip.endDate.replace(/-/g,'/')}</p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-[10px] uppercase font-bold text-muv-brown/40 mb-0.5">總花費 (NTD)</span>
          <span className="text-sm font-extrabold text-[#FF6B6B] bg-[#FFF4F4] px-2 py-0.5 rounded-lg border border-[#FF6B6B]/10">${tripTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* Days Tabs (Scrollable) */}
      <div className="flex overflow-x-auto gap-2.5 mb-6 pb-3 pt-1 -mx-5 px-5 select-none" style={{ scrollbarWidth: 'none' }}>
        {trip.days.map((day, idx) => (
          <button
            key={day.date}
            onClick={() => setActiveDayIndex(idx)}
            className={`flex-shrink-0 px-5 py-3 rounded-[20px] font-bold transition-all duration-300 ease-out active:scale-95 ${
              activeDayIndex === idx 
                ? 'bg-muv-orange text-white shadow-md shadow-muv-orange/30 scale-100 ring-2 ring-muv-orange/20 ring-offset-2 ring-offset-muv-bg translate-y-[-2px]' 
                : 'bg-white text-muv-brown/60 hover:bg-muv-orange/5 hover:text-muv-orange scale-[0.98] border-2 border-transparent hover:border-muv-orange/10 shadow-sm'
            }`}
          >
            Day {idx + 1}
            <span className={`block text-[11px] mt-1 font-extrabold tracking-wider ${activeDayIndex === idx ? 'opacity-90' : 'opacity-40'}`}>
              {day.date.substring(5).replace('-', '/')}
            </span>
          </button>
        ))}
      </div>

      {/* Events List & Day Summary */}
      <div className="flex-1 flex flex-col gap-4 pb-[100px]">
        {dayTotal > 0 && (
          <div className="flex justify-between items-center px-4 py-3 bg-white/60 mb-2 rounded-2xl border border-muv-brown/5 shadow-sm animate-in fade-in slide-in-from-top-2">
            <span className="text-xs font-bold text-muv-brown/60 uppercase tracking-widest">單日預估花費</span>
            <span className="text-base font-extrabold text-[#FF6B6B]">NT$ {dayTotal.toLocaleString()}</span>
          </div>
        )}

        {Object.keys(activeDay.events).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-white p-5 rounded-3xl shadow-lg shadow-muv-orange/5 mb-5 relative group">
               <MapPin size={40} className="text-muv-orange/50 relative z-10 group-hover:-translate-y-1 transition-transform" />
            </div>
            <h3 className="text-lg font-extrabold text-muv-brown mb-2 tracking-wide">這天好空閒呀！</h3>
            <p className="text-muv-brown/50 font-semibold text-sm">趕緊加入景點或美食，讓 Muvmuv 為你導航</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5 relative pt-2">
            {/* Timeline Line */}
            <div className="absolute left-[34px] top-6 bottom-4 w-1 bg-muv-brown-[0.03] z-0 rounded-full shadow-[inset_0_0_2px_rgba(0,0,0,0.05)]"></div>

            {activeDay.events.map((ev, index) => (
              <div key={ev.id} className="relative z-10 flex gap-4 animate-in slide-in-from-bottom-4 fade-in fill-mode-both" style={{ animationDelay: `${index * 80}ms` }}>
                <div className="flex flex-col items-center pt-2">
                  <div className="text-xs font-extrabold text-white bg-muv-orange px-2.5 py-1.5 rounded-xl shadow-md shadow-muv-orange/30 border-2 border-white translate-x-[-1px]">
                    {ev.time}
                  </div>
                </div>

                <Card className="flex-1 p-5 border-transparent group relative hover:-translate-y-1 hover:shadow-md hover:border-muv-orange/20 transition-all duration-300">
                  <button 
                    onClick={() => handleDeleteEvent(ev.id)}
                    className="absolute top-4 right-4 text-muv-brown/20 hover:text-red-400 hover:bg-red-50 transition-colors bg-muv-bg/50 rounded-full p-1.5 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                  <h4 className="text-[17px] font-extrabold text-muv-brown pr-8 mb-1">{ev.title}</h4>
                  {ev.note && (
                    <p className="text-sm text-muv-brown/60 mt-2 font-semibold leading-relaxed bg-[#FFFaf4] border border-muv-brown/5 p-3 rounded-xl">{ev.note}</p>
                  )}
                  {ev.expense && ev.expense.amount > 0 && (
                    <div className="mt-3.5 inline-flex items-center gap-2 bg-[#FFF4F4] text-[#FF6B6B] px-3 py-1.5 rounded-[14px] text-sm font-extrabold border border-[#FF6B6B]/15 shadow-sm">
                      <div className="text-[#FF6B6B]/80 bg-white p-1 rounded-full shadow-sm">
                        {CATEGORY_ICONS[ev.expense.category]}
                      </div>
                      ${ev.expense.amount.toLocaleString()}
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <div className="fixed bottom-[32px] left-0 right-0 max-w-md md:max-w-2xl mx-auto px-5 z-50 pointer-events-none flex justify-end">
        <Button 
          size="lg" 
          onClick={() => setIsModalOpen(true)}
          className="rounded-full w-[60px] h-[60px] p-0 shadow-xl shadow-muv-orange/40 hover:-translate-y-1 hover:scale-105 pointer-events-auto flex items-center justify-center animate-[bounce_2s_infinite]"
        >
          <Plus size={30} strokeWidth={2.5} />
        </Button>
      </div>

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-t-[36px] sm:rounded-[36px] p-6 pb-10 sm:pb-6 shadow-2xl animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-400 ease-out max-h-[92vh] overflow-y-auto no-scrollbar">
            <div className="w-12 h-1.5 bg-muv-brown/10 rounded-full mx-auto mb-6 sm:hidden"></div>
            <h3 className="text-xl font-extrabold text-muv-brown mb-6">新增行程 / 記帳 📝</h3>
            
            <form onSubmit={handleAddEvent} className="flex flex-col gap-5">
              <div className="flex gap-4">
                <div className="w-[35%]">
                  <label className="block text-xs uppercase tracking-widest font-extrabold text-muv-brown/50 mb-1.5">時間</label>
                  <input 
                    type="time" 
                    required
                    className="w-full bg-muv-bg/80 border-2 border-muv-brown/5 rounded-2xl px-3 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-extrabold text-muv-brown"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs uppercase tracking-widest font-extrabold text-muv-brown/50 mb-1.5">景點 / 活動名稱</label>
                  <input 
                    type="text" 
                    required autoFocus
                    placeholder="去哪裡玩？"
                    className="w-full bg-muv-bg/80 border-2 border-muv-brown/5 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-extrabold text-muv-brown placeholder-muv-brown/30"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-extrabold text-muv-brown/50 mb-1.5">備註 (選填)</label>
                <textarea 
                  placeholder="有什麼要注意的細節可以記在這裡..."
                  rows={2}
                  className="w-full bg-muv-bg/80 border-2 border-muv-brown/5 rounded-2xl px-4 py-3.5 focus:outline-none focus:border-muv-orange/60 focus:bg-white transition-all font-bold text-muv-brown placeholder-muv-brown/30 resize-none leading-relaxed"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
              </div>

              <div className="bg-[#FFF8F0] p-5 rounded-3xl border border-[#FFE8D1] mt-2 shadow-[inset_0_2px_10px_-5px_rgba(255,138,0,0.1)]">
                <h4 className="text-[13px] font-extrabold text-muv-orange flex items-center gap-2 mb-4 tracking-wide">
                  <Receipt size={18} strokeWidth={2.5} /> 順便記一筆花費？(選填)
                </h4>
                
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 font-black text-muv-brown/30 tracking-wider">NT$</span>
                    <input 
                      type="number" 
                      placeholder="0"
                      min="0"
                      className="w-full bg-white border-2 border-transparent rounded-2xl pl-[3.5rem] pr-4 py-3 focus:outline-none focus:border-muv-orange/30 shadow-sm transition-all font-black text-xl text-[#FF6B6B] placeholder-[#FF6B6B]/20"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                    />
                  </div>

                  {amount && (
                    <div className="flex gap-2 justify-between animate-in fade-in slide-in-from-top-1">
                      {Object.keys(CATEGORY_LABELS).map(catKey => (
                        <button
                          key={catKey}
                          type="button"
                          onClick={() => setCategory(catKey)}
                          className={`flex-1 flex flex-col items-center justify-center py-3 rounded-[18px] transition-all border-2 ${
                            category === catKey 
                              ? 'bg-muv-orange/10 border-muv-orange text-muv-orange font-extrabold shadow-sm scale-100' 
                              : 'bg-white border-transparent shadow-sm text-muv-brown/50 hover:bg-muv-brown/5 font-bold scale-[0.98]'
                          }`}
                        >
                          <div className={`mb-1.5 ${category === catKey ? 'scale-110 drop-shadow-sm' : 'scale-100'} transition-transform`}>
                            {CATEGORY_ICONS[catKey]}
                          </div>
                          <span className="text-[10px] tracking-widest uppercase">{CATEGORY_LABELS[catKey]}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                <Button type="button" variant="ghost" className="flex-1 text-muv-brown/60 hover:bg-muv-brown/5 bg-white border-2 border-muv-brown/5" onClick={() => setIsModalOpen(false)}>
                  取消
                </Button>
                <Button type="submit" className="flex-[2] shadow-xl shadow-muv-orange/30 tracking-widest">
                  確定新增
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
