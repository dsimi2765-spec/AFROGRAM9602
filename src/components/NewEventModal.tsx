import React, { useState } from 'react';
import { Calendar, MapPin, Tag, Plus, CheckCircle2, Clock } from 'lucide-react';
import { AlumniEvent } from '../types';

interface NewEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddEvent: (event: AlumniEvent) => void;
}

export const NewEventModal: React.FC<NewEventModalProps> = ({
  isOpen,
  onClose,
  onAddEvent
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'Gala' | 'Chapter Meetup' | 'Webinar' | 'Reunion'>('Chapter Meetup');
  const [date, setDate] = useState('October 24, 2024');
  const [time, setTime] = useState('6:30 PM - 9:30 PM GMT');
  const [location, setLocation] = useState('The Reform Club, Pall Mall, London');
  const [chapter, setChapter] = useState('London Chapter');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newEvt: AlumniEvent = {
      id: `evt-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || 'Join fellow Heritage alumni for an engaging evening of conversation, insights, and reconnection.',
      type,
      date,
      time,
      location,
      chapter,
      imageUrl,
      attendeesCount: 1,
      isRsvpd: false
    };

    onAddEvent(newEvt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024] text-white">
        <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">Create New Alumni Event</h3>
              <p className="text-xs text-emerald-200/70">Schedule reunions, galas, and regional meetups</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-400/60 hover:text-emerald-200 p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Event Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Annual London Autumn Gala & Leadership Panel"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Event Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="Gala" className="bg-[#0c1611] text-white">Annual Gala & Dinner</option>
                <option value="Chapter Meetup" className="bg-[#0c1611] text-white">Chapter Reception</option>
                <option value="Reunion" className="bg-[#0c1611] text-white">Class Reunion</option>
                <option value="Webinar" className="bg-[#0c1611] text-white">Global Virtual Keynote</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Hosting Chapter
              </label>
              <select
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="London Chapter" className="bg-[#0c1611] text-white">London Chapter</option>
                <option value="San Francisco Chapter" className="bg-[#0c1611] text-white">San Francisco Chapter</option>
                <option value="New York Chapter" className="bg-[#0c1611] text-white">New York Chapter</option>
                <option value="Boston Chapter" className="bg-[#0c1611] text-white">Boston Chapter</option>
                <option value="Global Network" className="bg-[#0c1611] text-white">Global Network (Virtual)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Date *
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Time *
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Venue / Location *
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-emerald-300 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-white"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#162a20]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-emerald-300/70 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer"
            >
              Publish Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
