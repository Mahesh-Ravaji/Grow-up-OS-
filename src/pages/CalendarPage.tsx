import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { useCommunity } from '../contexts/CommunityContext';
import { useSkills } from '../contexts/SkillContext';

const CalendarPage = () => {
  const { calendarSkills, addCalendarSkill, removeCalendarSkill } = useCommunity();
  const { allSkills } = useSkills();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showSkillSelector, setShowSkillSelector] = useState<string | null>(null);

  const getWeekStart = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff)).toISOString().split('T')[0];
  };

  const getWeeksInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const weeks = [];
    let currentWeek = getWeekStart(firstDay);
    
    while (new Date(currentWeek) <= lastDay) {
      weeks.push(currentWeek);
      const nextWeek = new Date(currentWeek);
      nextWeek.setDate(nextWeek.getDate() + 7);
      currentWeek = nextWeek.toISOString().split('T')[0];
    }
    
    return weeks;
  };

  const getSkillForWeek = (weekStart: string) => {
    const calendarSkill = calendarSkills.find(cs => cs.weekStart === weekStart);
    if (!calendarSkill) return null;
    return allSkills.find(skill => skill.id === calendarSkill.skillId);
  };

  const formatWeekRange = (weekStart: string) => {
    const start = new Date(weekStart);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const isCurrentWeek = (weekStart: string) => {
    const today = new Date();
    const currentWeekStart = getWeekStart(today);
    return weekStart === currentWeekStart;
  };

  const handleAddSkill = (weekStart: string, skillId: string) => {
    addCalendarSkill(skillId, weekStart);
    setShowSkillSelector(null);
  };

  const handleRemoveSkill = (weekStart: string, skillId: string) => {
    removeCalendarSkill(skillId, weekStart);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  const weeks = getWeeksInMonth(currentDate);

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="gradient-text mb-4 flex items-center justify-center gap-2">
          <Calendar className="h-8 w-8" />
          Glow-Up Calendar
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Plan your skill journey by assigning one skill per week. Stay organized and track your glow-up progress.
        </p>
      </motion.div>

      <div className="glow-card p-8 mb-8">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <h2 className="text-2xl font-bold">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          {weeks.map((weekStart, index) => {
            const skill = getSkillForWeek(weekStart);
            const isCurrent = isCurrentWeek(weekStart);
            
            return (
              <motion.div
                key={weekStart}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-6 rounded-lg border-2 transition-colors ${
                  isCurrent 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">
                        Week of {formatWeekRange(weekStart)}
                      </h3>
                      {isCurrent && (
                        <span className="px-2 py-1 bg-primary-500 text-white text-xs rounded-full">
                          Current Week
                        </span>
                      )}
                    </div>
                    
                    {skill ? (
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{skill.emoji}</div>
                        <div>
                          <div className="font-medium">{skill.name}</div>
                          <div className="text-sm text-gray-600">{skill.tagline}</div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500">No skill assigned</p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {skill ? (
                      <button
                        onClick={() => handleRemoveSkill(weekStart, skill.id)}
                        className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowSkillSelector(weekStart)}
                        className="btn-primary py-2 flex items-center gap-2"
                      >
                        <Plus className="h-5 w-5" />
                        Add Skill
                      </button>
                    )}
                  </div>
                </div>
                
                {showSkillSelector === weekStart && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 pt-4 border-t border-gray-200"
                  >
                    <h4 className="font-medium mb-3">Choose a skill for this week:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
                      {allSkills.map(skill => (
                        <button
                          key={skill.id}
                          onClick={() => handleAddSkill(weekStart, skill.id)}
                          className="p-3 text-left border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <div className="text-2xl">{skill.emoji}</div>
                            <div>
                              <div className="font-medium text-sm">{skill.name}</div>
                              <div className="text-xs text-gray-600">{skill.tagline}</div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="mt-3 flex justify-end">
                      <button
                        onClick={() => setShowSkillSelector(null)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="text-center">
        <div className="glow-card p-6 inline-block">
          <h3 className="font-bold mb-2">💡 Pro Tip</h3>
          <p className="text-gray-600">
            Focus on one skill per week for the best results. Consistency beats intensity!
          </p>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;