export default function About() {
  return (
    <div className="min-h-screen bg-chart-dark py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4" data-testid="about-title">
            About Vlasje24
          </h1>
          <p className="text-gray-400 text-lg">
            Your weekly music chart destination
          </p>
        </div>

        <div className="bg-chart-card rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-chart-accent">What is Vlasje24?</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Vlasje24 is a weekly music chart that showcases the top 24 most popular songs of the moment. 
            Every week, we release a new chart featuring the hottest tracks, allowing you to discover 
            trending music and follow your favorite songs' journey through the rankings.
          </p>
          
          <h2 className="text-2xl font-semibold mb-4 text-chart-accent">Features</h2>
          <ul className="text-gray-300 space-y-3">
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>Weekly updated chart with the top 24 songs</span>
            </li>
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>Track position changes and song movements</span>
            </li>
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>30-second preview for each song</span>
            </li>
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>Detailed song and artist information</span>
            </li>
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>Historical chart position tracking</span>
            </li>
            <li className="flex items-start">
              <span className="text-chart-accent mr-3">•</span>
              <span>Navigate through previous weeks' charts</span>
            </li>
          </ul>
        </div>

        <div className="bg-chart-card rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-4 text-chart-accent">How to Use</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              <strong className="text-white">Browse the Chart:</strong> The homepage displays the current week's top 24 songs 
              with their positions, changes from the previous week, and how many weeks they've been charting.
            </p>
            <p>
              <strong className="text-white">Listen to Previews:</strong> Click the play button next to any song to hear a 
              30-second preview.
            </p>
            <p>
              <strong className="text-white">Explore Song Details:</strong> Click on a song title to view its complete chart 
              history and position trends over time.
            </p>
            <p>
              <strong className="text-white">Discover Artists:</strong> Click on an artist name to see all their songs that 
              have appeared in the charts.
            </p>
            <p>
              <strong className="text-white">Navigate Weeks:</strong> Use the previous and next week buttons to explore 
              historical charts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}