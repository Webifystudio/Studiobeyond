"use client";

import { useState, useMemo } from 'react';
import { ContentCard } from './content-card';
import type { Content } from '@/lib/data';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Label } from './ui/label';

const genres = ['All', 'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Thriller', 'Fantasy', 'Romance', 'Slice of Life', 'Adventure'];

export function BrowseContent({ allContent }: { allContent: Content[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [yearRange, setYearRange] = useState([2015, new Date().getFullYear()]);

  const filteredContent = useMemo(() => {
    return allContent.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'All' || item.genre === selectedGenre;
      const matchesYear = item.releaseYear >= yearRange[0] && item.releaseYear <= yearRange[1];
      return matchesSearch && matchesGenre && matchesYear;
    });
  }, [allContent, searchTerm, selectedGenre, yearRange]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-lg border bg-card p-6 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input 
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 rounded-full bg-input border-none focus-visible:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 sm:items-center">
          <Select value={selectedGenre} onValueChange={setSelectedGenre}>
            <SelectTrigger className="w-full sm:w-[180px] h-12 rounded-full bg-input border-none">
              <SelectValue placeholder="Filter by genre" />
            </SelectTrigger>
            <SelectContent>
              {genres.map(genre => (
                <SelectItem key={genre} value={genre}>{genre}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="w-full sm:w-[250px] space-y-2">
            <Label className="px-2">Release Year: {yearRange[0]} - {yearRange[1]}</Label>
             <Slider
              min={2015}
              max={new Date().getFullYear()}
              step={1}
              value={yearRange}
              onValueChange={(value) => setYearRange(value)}
            />
          </div>
        </div>
      </div>
      
      {filteredContent.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-8">
          {filteredContent.map(item => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
            <h3 className="text-2xl font-headline font-semibold">No Results Found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
