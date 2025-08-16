import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Archive from "@/pages/archive";
import SongDetails from "@/pages/song-details";
import ArtistDetails from "@/pages/artist-details";
import Header from "@/components/header";

function Router() {
  return (
    <div className="min-h-screen bg-chart-dark text-white">
      <Header />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/archive" component={Archive} />
        <Route path="/chart/:id" component={Home} />
        <Route path="/song/:id" component={SongDetails} />
        <Route path="/artist/:name" component={ArtistDetails} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
