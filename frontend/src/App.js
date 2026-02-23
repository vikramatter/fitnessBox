import { useState } from 'react';
import { 
  TopBar, 
  ChallengeHeader, 
  Sidebar, 
  SubmissionBanner, 
  FeedCard, 
  ParticipantSection 
} from '@backstagepass/ui';
import { days, posts, participants } from './data/mockData';

function App() {
  const [currentDay] = useState(1);
  const totalDays = 9;

  return (
    <div className="min-h-screen bg-background" data-testid="app-container">
      <TopBar />
      <ChallengeHeader currentDay={currentDay} totalDays={totalDays} />
      
      <div className="flex">
        <Sidebar days={days} currentDay={currentDay} />
        
        <main className="flex-1 p-8 max-w-4xl mx-auto" data-testid="main-content">
          <SubmissionBanner />
          
          <div className="space-y-6">
            {posts.map((post, index) => (
              <FeedCard key={post.id} post={post} index={index} />
            ))}
          </div>

          <ParticipantSection participants={participants} participantCount={85} />
        </main>
      </div>
    </div>
  );
}

export default App;
