import React, { useState } from 'react';
import { TOPIC_FILTERS } from '../data/portfolioData';
import { Sparkles, RefreshCw, Target, ShoppingBag, Smartphone, Layout, ArrowRight } from 'lucide-react';

interface TopicDiscoveryProps {
  onSelectTopic: (topicId: string) => void;
  selectedTopic: string;
}

export const TopicDiscovery: React.FC<TopicDiscoveryProps> = ({ onSelectTopic, selectedTopic }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'RefreshCw':
        return <RefreshCw className="w-4 h-4" />;
      case 'Target':
        return <Target className="w-4 h-4" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-4 h-4" />;
      case 'Smartphone':
        return <Smartphone className="w-4 h-4" />;
      case 'Layout':
        return <Layout className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const activeTopicObj = TOPIC_FILTERS.find((t) => t.id === selectedTopic) || TOPIC_FILTERS[0];

  return (
    <section className="bg-neutral-900 text-white py-12 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Explore by Solution</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            What is holding your website back?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2">
            Click a challenge below to explore tailored design systems and portfolio transformations:
          </p>
        </div>

        {/* Topic Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
          {TOPIC_FILTERS.map((topic) => {
            const isSelected = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => onSelectTopic(topic.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-400 text-neutral-950 shadow-md scale-105'
                    : 'bg-neutral-800/80 text-neutral-300 hover:bg-neutral-700 hover:text-white border border-neutral-700/60'
                }`}
              >
                <span className={isSelected ? 'text-neutral-950' : 'text-amber-400'}>
                  {getIcon(topic.icon)}
                </span>
                <span>{topic.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Topic Context Card */}
        <div className="mt-8 max-w-3xl mx-auto bg-neutral-800/50 rounded-2xl p-5 border border-neutral-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center flex-shrink-0">
              {getIcon(activeTopicObj.icon)}
            </div>
            <div>
              <div className="text-xs font-semibold uppercase text-amber-400 tracking-wider">
                Focused Category
              </div>
              <div className="text-sm sm:text-base font-bold text-white">
                {activeTopicObj.label} — <span className="text-neutral-400 font-normal">{activeTopicObj.desc}</span>
              </div>
            </div>
          </div>
          <a
            href="#work"
            className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-700 hover:bg-neutral-600 text-white text-xs font-semibold transition-colors"
          >
            View Projects
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
