import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Tag, Check, Plus, ExternalLink, Award } from 'lucide-react';
import { AlumniEvent } from '../types';

interface EventsPageProps {
  events: AlumniEvent[];
  onToggleRsvp: (eventId: string) => void;
  onOpenNewEventModal: () => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  events,
  onToggleRsvp,
  onOpenNewEventModal
}) => {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedEvent, setSelectedEvent] = useState<AlumniEvent | null>(null);

  const filteredEvents = events.filter((evt) => {
    if (selectedType === 'All') return true;
    return evt.type === selectedType;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-2">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
            Alumni Events & Reunions
          </h1>
          <p className="text-sm sm:text-base text-emerald-200/70">
            Gather with your set, attend regional chapter dinners, and join global virtual roundtables.
          </p>
        </div>

        <button
          onClick={onOpenNewEventModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#0a150f] border border-emerald-600 text-emerald-400 text-xs font-semibold rounded-lg hover:bg-emerald-950/60 hover:text-emerald-300 transition-colors shadow-2xs self-start md:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Host a Chapter Event</span>
        </button>
      </div>

      {/* Type Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {['All', 'Gala', 'Chapter Meetup', 'Webinar', 'Reunion'].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedType === type
                ? 'bg-emerald-500 text-black font-bold shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                : 'bg-[#0c1611] border border-[#183024] text-emerald-200 hover:bg-[#13281e]'
            }`}
          >
            {type === 'All' ? 'All Events' : type}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            className="bg-[#0c1611] rounded-xl border border-[#183024] overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-[#08100c]">
                <img
                  src={evt.imageUrl}
                  alt={evt.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#060c08]/90 backdrop-blur-xs text-emerald-300 border border-emerald-800/40 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                  {evt.type}
                </div>
                <div className="absolute top-3 right-3 bg-[#0c1611]/95 text-emerald-200 border border-[#183024] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                  {evt.chapter}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-xl font-bold text-white mb-2 leading-snug">
                  {evt.title}
                </h3>
                <p className="text-xs text-emerald-100/70 line-clamp-2 mb-4 leading-relaxed">
                  {evt.description}
                </p>

                <div className="space-y-2 text-xs text-emerald-200/80">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-400/80 shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400/80 shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 flex items-center justify-between border-t border-[#162a20] mt-4">
              <div className="text-xs text-emerald-300 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>{evt.attendeesCount} Registered</span>
              </div>

              <button
                onClick={() => onToggleRsvp(evt.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  evt.isRsvpd
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 flex items-center gap-1'
                    : 'bg-emerald-500 text-black font-bold hover:bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                }`}
              >
                {evt.isRsvpd ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> RSVP'd
                  </>
                ) : (
                  'RSVP Now'
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
