import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  CheckCircle, 
  FileText,
  Search,
  Filter,
  Download,
  Calendar,
  Building,
  Globe,
  Eye,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { mockApprovedSubmissions, type Submission } from '@/utils/mockData';
import { cn } from '@/lib/utils';

export default function Certificates() {
  const [certificates] = useState(mockApprovedSubmissions);
  const [selectedCertificate, setSelectedCertificate] = useState<Submission | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterYear, setFilterYear] = useState('all');

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = filterDepartment === 'all' || cert.department === filterDepartment;
    const matchesCategory = filterCategory === 'all' || cert.category === filterCategory;
    const matchesLevel = filterLevel === 'all' || 
      (filterLevel === 'no-level' && cert.level === null) ||
      (filterLevel !== 'no-level' && cert.level === filterLevel);
    const matchesYear = filterYear === 'all' || cert.year.toString() === filterYear;
    
    return matchesSearch && matchesDepartment && matchesCategory && matchesLevel && matchesYear;
  });

  const getLevelBadgeColor = (level: string | null) => {
    if (!level) return 'bg-gradient-to-r from-gray-500 to-gray-600';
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

  const departments = [...new Set(certificates.map(c => c.department))].sort();
  const categories = [...new Set(certificates.map(c => c.category))].sort();
  const levels = [...new Set(certificates.map(c => c.level).filter(Boolean))].sort();
  const years = [...new Set(certificates.map(c => c.year))].sort((a, b) => b - a);

  const stats = {
    total: certificates.length,
    thisMonth: certificates.filter(c => {
      const approvedDate = new Date(c.approvedDate || c.dateSubmitted);
      const thisMonth = new Date();
      return approvedDate.getMonth() === thisMonth.getMonth() && 
             approvedDate.getFullYear() === thisMonth.getFullYear();
    }).length,
    byCategory: categories.reduce((acc, cat) => {
      acc[cat] = certificates.filter(c => c.category === cat).length;
      return acc;
    }, {} as Record<string, number>),
    internships: certificates.filter(c => c.category === 'Internship').length
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
            <Award className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground">Approved Certificates</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              All faculty approved certificates and achievements
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          <Card className="glass-card">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="p-1.5 md:p-2 bg-primary/10 rounded-lg">
                  <Award className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">{stats.total}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Total</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="p-1.5 md:p-2 bg-blue-500/10 rounded-lg">
                  <Calendar className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">{stats.thisMonth}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">This Month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="p-1.5 md:p-2 bg-purple-500/10 rounded-lg">
                  <Building className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">{stats.internships}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Internships</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="p-1.5 md:p-2 bg-orange-500/10 rounded-lg">
                  <Globe className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">
                    {certificates.filter(c => c.level === 'International').length}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground">International</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by student name, certificate title, or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3">
            <Select value={filterYear} onValueChange={setFilterYear}>
              <SelectTrigger className="text-xs md:text-sm">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map(year => (
                  <SelectItem key={year} value={year.toString()}>Year {year}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="text-xs md:text-sm">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Depts</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>
                    {dept.length > 15 ? `${dept.substring(0, 15)}...` : dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="text-xs md:text-sm">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger className="text-xs md:text-sm">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="no-level">No Level</SelectItem>
                {levels.map(level => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setFilterDepartment('all');
                setFilterCategory('all');
                setFilterLevel('all');
                setFilterYear('all');
              }}
              className="text-xs md:text-sm"
            >
              Clear All
            </Button>
          </div>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="grid gap-3 md:gap-4">
        {filteredCertificates.map((certificate, index) => {
          const CategoryIcon = getCategoryIcon(certificate.category);
          
          return (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="group"
            >
              <Card className="glass-card hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedCertificate(certificate)}>
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-3 md:gap-4">
                    {/* Left: Certificate Info */}
                    <div className="flex-1 space-y-2 md:space-y-3">
                      <div className="flex items-start gap-2 md:gap-3">
                        <div className="p-1.5 md:p-2 bg-success/10 rounded-lg">
                          <CategoryIcon className="w-4 h-4 md:w-5 md:h-5 text-success" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm md:text-base text-foreground line-clamp-2">
                            {certificate.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-1 text-xs md:text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              <span className="truncate max-w-32 md:max-w-none">
                                {certificate.studentName} ({certificate.rollNo})
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Building className="w-3 h-3" />
                              <span className="truncate max-w-24 md:max-w-none">{certificate.department}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Year {certificate.year}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Approval Info */}
                      <div className="flex items-center gap-2 text-xs md:text-sm">
                        <div className="flex items-center gap-1 text-success">
                          <CheckCircle className="w-3 h-3 md:w-4 md:h-4" />
                          Approved {new Date(certificate.approvedDate || certificate.dateSubmitted).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    {/* Right: Badges & Actions */}
                    <div className="flex flex-col gap-2 md:gap-3 lg:items-end">
                      <div className="flex flex-wrap gap-1 md:gap-2">
                        {certificate.level && (
                          <Badge className={cn("text-white font-medium text-xs", getLevelBadgeColor(certificate.level))}>
                            {certificate.level}
                          </Badge>
                        )}
                        <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800 text-xs">
                          {certificate.category}
                        </Badge>
                        <Badge className="bg-green-500 text-white text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Approved
                        </Badge>
                      </div>

                      <div className="flex gap-1 md:gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="hover:bg-primary hover:text-primary-foreground text-xs md:text-sm px-2 md:px-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCertificate(certificate);
                          }}
                        >
                          <Eye className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                          <span className="hidden md:inline">View</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="hover:bg-green-500 hover:text-white text-xs md:text-sm px-2 md:px-3"
                        >
                          <Download className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                          <span className="hidden md:inline">Download</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}

        {filteredCertificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 md:py-12"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-6 h-6 md:w-8 md:h-8 text-muted-foreground" />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">
              No Certificates Found
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              No certificates match your current filters. Try adjusting your search criteria.
            </p>
          </motion.div>
        )}
      </div>

      {/* Certificate Detail Modal */}
      <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass">
          {selectedCertificate && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg md:text-xl font-bold text-foreground flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-success" />
                  Certificate Details
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 md:space-y-6">
                {/* Student Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Student Information</h4>
                    <div className="glass-card p-4 space-y-2">
                      <p><span className="font-medium">Name:</span> {selectedCertificate.studentName}</p>
                      <p><span className="font-medium">Roll No:</span> {selectedCertificate.rollNo}</p>
                      <p><span className="font-medium">Department:</span> {selectedCertificate.department}</p>
                      <p><span className="font-medium">Year:</span> {selectedCertificate.year}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Certificate Details</h4>
                    <div className="glass-card p-4 space-y-2">
                      <p><span className="font-medium">Category:</span> {selectedCertificate.category}</p>
                      {selectedCertificate.level ? (
                        <p><span className="font-medium">Level:</span> {selectedCertificate.level}</p>
                      ) : (
                        <p><span className="font-medium">Type:</span> {selectedCertificate.category} (No level applicable)</p>
                      )}
                      <p><span className="font-medium">Submitted:</span> {new Date(selectedCertificate.dateSubmitted).toLocaleDateString()}</p>
                      <p><span className="font-medium">Approved:</span> {new Date(selectedCertificate.approvedDate || selectedCertificate.dateSubmitted).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {/* Approval Status */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Approval Status</h4>
                  <div className="glass-card p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-success/10 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-success" />
                      </div>
                      <div>
                        <p className="font-medium text-success">Certificate Approved</p>
                        <p className="text-sm text-muted-foreground">
                          Approved by Faculty on {new Date(selectedCertificate.approvedDate || selectedCertificate.dateSubmitted).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Title */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Achievement Title</h4>
                  <div className="glass-card p-4">
                    <p className="text-lg font-medium">{selectedCertificate.title}</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Description</h4>
                  <div className="glass-card p-4">
                    <p className="whitespace-pre-wrap">{selectedCertificate.description}</p>
                  </div>
                </div>

                {/* File Download */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Certificate File</h4>
                  <div className="glass-card p-4">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline" className="flex-1 sm:flex-none">
                        <FileText className="w-4 h-4 mr-2" />
                        View Certificate
                      </Button>
                      <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 flex-1 sm:flex-none">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}