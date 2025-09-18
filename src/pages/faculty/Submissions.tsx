import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  Eye, 
  Check, 
  X, 
  FileText,
  User,
  Calendar,
  Building,
  Award,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { mockSubmissions, type Submission } from '@/utils/mockData';
import { cn } from '@/lib/utils';

export default function Submissions() {
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const { toast } = useToast();

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = filterDepartment === 'all' || submission.department === filterDepartment;
    const matchesCategory = filterCategory === 'all' || submission.category === filterCategory;
    
    return matchesSearch && matchesDepartment && matchesCategory;
  });

  const handleApprove = (submissionId: string) => {
    setSubmissions(prev => prev.filter(s => s.id !== submissionId));
    setSelectedSubmission(null);
    
    toast({
      title: "Submission Approved",
      description: "The certificate has been approved and moved to certificates page.",
      className: "animate-bounce-in"
    });
  };

  const handleReject = () => {
    if (!selectedSubmission || !rejectReason.trim()) return;
    
    setSubmissions(prev => prev.filter(s => s.id !== selectedSubmission.id));
    setSelectedSubmission(null);
    setShowRejectModal(false);
    setRejectReason('');
    
    toast({
      title: "Submission Rejected",
      description: "The student has been notified with your feedback.",
      variant: "destructive",
      className: "animate-shake"
    });
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'International': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'National': return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      case 'District': return 'bg-gradient-to-r from-green-500 to-emerald-500';
      case 'Inter-college': return 'bg-gradient-to-r from-orange-500 to-red-500';
      case 'Inter-institution': return 'bg-gradient-to-r from-indigo-500 to-purple-500';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Competition': return Award;
      case 'Sports': return Globe;
      case 'Research': return FileText;
      case 'Technical': return FileText;
      case 'Cultural': return Award;
      case 'Academic': return FileText;
      case 'Group Project': return FileText;
      case 'Personal Project': return FileText;
      case 'Internship': return Building;
      default: return FileText;
    }
  };

  const departments = [...new Set(mockSubmissions.map(s => s.department))];
  const categories = [...new Set(mockSubmissions.map(s => s.category))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Suspicious Submissions</h1>
            <p className="text-muted-foreground">
              Review submissions flagged by AI for manual verification
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Search by student name, title, or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="sm:max-w-md"
          />
          
          <Select value={filterDepartment} onValueChange={setFilterDepartment}>
            <SelectTrigger className="sm:w-48">
              <SelectValue placeholder="Filter by Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="sm:w-48">
              <SelectValue placeholder="Filter by Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Submissions Grid */}
      <div className="grid gap-4">
        <AnimatePresence>
          {filteredSubmissions.map((submission, index) => {
            const CategoryIcon = getCategoryIcon(submission.category);
            
            return (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="group"
              >
                <Card className="glass-card hover:shadow-lg transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedSubmission(submission)}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Left: Student & Submission Info */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-warning/10 rounded-lg">
                            <CategoryIcon className="w-5 h-5 text-warning" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground truncate">
                              {submission.title}
                            </h3>
                            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {submission.studentName} ({submission.rollNo})
                              </div>
                              <div className="flex items-center gap-1">
                                <Building className="w-3 h-3" />
                                {submission.department}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Year {submission.year}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* AI Notes */}
                        {submission.aiNotes && (
                          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                            <div className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                                  AI Verification Notes
                                </p>
                                <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                                  {submission.aiNotes}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right: Badges & Actions */}
                      <div className="flex flex-col gap-3 lg:items-end">
                        <div className="flex flex-wrap gap-2">
                          {submission.level && (
                            <Badge className={cn("text-white font-medium", getLevelBadgeColor(submission.level))}>
                              {submission.level}
                            </Badge>
                          )}
                          <Badge variant="outline" className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800">
                            {submission.category}
                          </Badge>
                          <Badge variant="outline" className="status-suspicious">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Needs Review
                          </Badge>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="hover:bg-primary hover:text-primary-foreground"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSubmission(submission);
                            }}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                          
                          <Button
                            size="sm"
                            variant="outline"
                            className="hover:bg-green-500 hover:text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleApprove(submission.id);
                            }}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          
                          <Button
                            size="sm"
                            variant="outline"
                            className="hover:bg-red-500 hover:text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSubmission(submission);
                              setShowRejectModal(true);
                            }}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredSubmissions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Suspicious Submissions
            </h3>
            <p className="text-muted-foreground">
              Great! All submissions have been processed or there are no submissions matching your filters.
            </p>
          </motion.div>
        )}
      </div>

      {/* Submission Detail Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass">
          {selectedSubmission && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-foreground">
                  Submission Details
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Student Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Student Information</h4>
                    <div className="glass-card p-4 space-y-2">
                      <p><span className="font-medium">Name:</span> {selectedSubmission.studentName}</p>
                      <p><span className="font-medium">Roll No:</span> {selectedSubmission.rollNo}</p>
                      <p><span className="font-medium">Department:</span> {selectedSubmission.department}</p>
                      <p><span className="font-medium">Year:</span> {selectedSubmission.year}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Submission Details</h4>
                    <div className="glass-card p-4 space-y-2">
                      <p><span className="font-medium">Category:</span> {selectedSubmission.category}</p>
                      {selectedSubmission.level && (
                        <p><span className="font-medium">Level:</span> {selectedSubmission.level}</p>
                      )}
                      {selectedSubmission.category === 'Internship' && !selectedSubmission.level && (
                        <p><span className="font-medium">Type:</span> Internship (No level applicable)</p>
                      )}
                      <p><span className="font-medium">Date Submitted:</span> {new Date(selectedSubmission.dateSubmitted).toLocaleDateString()}</p>
                      <p><span className="font-medium">Status:</span> 
                        <Badge className="ml-2 status-suspicious">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {selectedSubmission.status}
                        </Badge>
                      </p>
                      {selectedSubmission.category === 'Internship' && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-2">
                          <p className="text-sm text-blue-800 dark:text-blue-200">
                            <strong>Note:</strong> Internship certificates are AI-verified but require faculty approval.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Certificate Title */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Certificate/Achievement Title</h4>
                  <div className="glass-card p-4">
                    <p className="text-lg font-medium">{selectedSubmission.title}</p>
                  </div>
                </div>

                {/* Full Description */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Full Description</h4>
                  <div className="glass-card p-4">
                    <p className="whitespace-pre-wrap">{selectedSubmission.description}</p>
                  </div>
                </div>

                {/* AI Notes */}
                {selectedSubmission.aiNotes && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">AI Verification Notes</h4>
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                        <p className="text-amber-800 dark:text-amber-200">{selectedSubmission.aiNotes}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* File Link */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Certificate File</h4>
                  <div className="glass-card p-4">
                    <Button variant="outline" className="w-full sm:w-auto">
                      <FileText className="w-4 h-4 mr-2" />
                      View Certificate PDF
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button
                    onClick={() => handleApprove(selectedSubmission.id)}
                    className="bg-gradient-success hover:opacity-90 text-white animate-bounce-in"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve Certificate
                  </Button>
                  
                  <Button
                    variant="destructive"
                    onClick={() => setShowRejectModal(true)}
                    className="animate-shake"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reject Submission
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Modal */}
      <Dialog open={showRejectModal} onOpenChange={setShowRejectModal}>
        <DialogContent className="glass">
          <DialogHeader>
            <DialogTitle className="text-destructive">Reject Submission</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Please provide feedback to help the student understand why their submission was rejected.
            </p>
            
            <Textarea
              placeholder="Enter your feedback here..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={4}
            />
            
            <div className="flex gap-3">
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={!rejectReason.trim()}
              >
                Confirm Rejection
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowRejectModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}