import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FacultyLayout } from "./components/layout/FacultyLayout";
import Submissions from "./pages/faculty/Submissions";
import Certificates from "./pages/faculty/Certificates";
import Messages from "./pages/faculty/Messages";
import Profile from "./pages/faculty/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Redirect root to faculty dashboard */}
          <Route path="/" element={<Navigate to="/faculty/submissions" replace />} />
          
          {/* Faculty Routes */}
          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<Navigate to="/faculty/submissions" replace />} />
            <Route path="submissions" element={<Submissions />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="messages" element={<Messages />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          
          {/* 404 Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
