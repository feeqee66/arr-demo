import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
// Removed Select import to fix build issues
import { 
  ArrowLeft, 
  AlertTriangle, 
  Camera, 
  MapPin,
  Clock,
  Plus,
  Send,
  CheckCircle,
  XCircle,
  Eye,
  User,
  Phone,
  Calendar,
  FileText,
  Shield,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Page } from "../App";

interface DamageReportPageProps {
  onNavigate: (page: Page) => void;
}

interface DamageReport {
  id: number;
  title: string;
  description: string;
  category: 'structural' | 'safety' | 'vandalism' | 'maintenance' | 'accessibility';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  coordinates: string;
  reportedBy: string;
  reportedDate: string;
  status: 'pending' | 'acknowledged' | 'in_progress' | 'resolved' | 'rejected';
  images: string[];
  contactInfo?: string;
  estimatedCost?: string;
  authority: string;
}

export function DamageReportPage({ onNavigate }: DamageReportPageProps) {
  const [showReportForm, setShowReportForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    category: '',
    severity: '',
    location: '',
    contactInfo: ''
  });

  const [reports, setReports] = useState<DamageReport[]>([
    {
      id: 1,
      title: "Loose Stone on Main Arch",
      description: "There's a loose stone on the eastern side of the main arch, approximately 3 meters from the ground. It could potentially fall and cause injury to visitors. The mortar around it appears to be weathered.",
      category: 'structural',
      severity: 'high',
      location: "Charminar Main Arch - Eastern Side",
      coordinates: "17.3616°N, 78.4747°E",
      reportedBy: "Ramesh Kumar",
      reportedDate: "2024-09-14",
      status: 'in_progress',
      images: ["https://images.unsplash.com/photo-1741545979534-02f59c742730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFybWluYXIlMjBoeWRlcmFiYWQlMjBtb251bWVudCUyMGhlcml0YWdlfGVufDF8fHx8MTc1ODExMTAzOHww&ixlib=rb-4.1.0&q=80&w=400"],
      contactInfo: "+91-9876543210",
      estimatedCost: "₹25,000 - ₹50,000",
      authority: "Archaeological Survey of India"
    },
    {
      id: 2,
      title: "Broken Handrail on Stairs",
      description: "The metal handrail on the spiral staircase to the second floor is broken and could cause visitors to lose balance. Multiple people have reported near-falls due to this issue.",
      category: 'safety',
      severity: 'medium',
      location: "Charminar Internal Staircase",
      coordinates: "17.3616°N, 78.4747°E",
      reportedBy: "Priya Sharma",
      reportedDate: "2024-09-12",
      status: 'acknowledged',
      images: [],
      contactInfo: "priya.sharma@email.com",
      estimatedCost: "₹5,000 - ₹10,000",
      authority: "Hyderabad Municipal Corporation"
    },
    {
      id: 3,
      title: "Graffiti on Historical Wall",
      description: "Fresh graffiti has been spray-painted on the northern wall of the monument. This vandalism is defacing the historical structure and needs immediate attention.",
      category: 'vandalism',
      severity: 'medium',
      location: "Charminar Northern Wall",
      coordinates: "17.3617°N, 78.4747°E",
      reportedBy: "Ahmed Khan",
      reportedDate: "2024-09-10",
      status: 'resolved',
      images: [],
      contactInfo: "+91-9123456789",
      estimatedCost: "₹2,000 - ₹5,000",
      authority: "Tourism Department"
    },
    {
      id: 4,
      title: "Wheelchair Access Blocked",
      description: "The designated wheelchair access ramp is blocked by street vendor stalls, making it impossible for differently-abled visitors to access the monument.",
      category: 'accessibility',
      severity: 'high',
      location: "Charminar Main Entrance",
      coordinates: "17.3616°N, 78.4746°E",
      reportedBy: "Accessibility Advocate",
      reportedDate: "2024-09-08",
      status: 'pending',
      images: [],
      authority: "Municipal Authority"
    }
  ]);

  const categories = [
    { id: 'structural', name: 'Structural Issue', icon: AlertTriangle, color: 'bg-red-500' },
    { id: 'safety', name: 'Safety Hazard', icon: Shield, color: 'bg-orange-500' },
    { id: 'vandalism', name: 'Vandalism', icon: XCircle, color: 'bg-purple-500' },
    { id: 'maintenance', name: 'Maintenance', icon: FileText, color: 'bg-blue-500' },
    { id: 'accessibility', name: 'Accessibility', icon: User, color: 'bg-green-500' }
  ];

  const severityLevels = [
    { id: 'low', name: 'Low Priority', color: 'bg-green-500' },
    { id: 'medium', name: 'Medium Priority', color: 'bg-yellow-500' },
    { id: 'high', name: 'High Priority', color: 'bg-orange-500' },
    { id: 'critical', name: 'Critical', color: 'bg-red-500' }
  ];

  const statusTypes = [
    { id: 'pending', name: 'Pending Review', color: 'bg-gray-500' },
    { id: 'acknowledged', name: 'Acknowledged', color: 'bg-blue-500' },
    { id: 'in_progress', name: 'In Progress', color: 'bg-yellow-500' },
    { id: 'resolved', name: 'Resolved', color: 'bg-green-500' },
    { id: 'rejected', name: 'Rejected', color: 'bg-red-500' }
  ];

  const handleSubmitReport = () => {
    if (newReport.title.trim() && newReport.description.trim() && newReport.category && newReport.severity) {
      const report: DamageReport = {
        id: reports.length + 1,
        title: newReport.title,
        description: newReport.description,
        category: newReport.category as any,
        severity: newReport.severity as any,
        location: newReport.location || "Charminar Area",
        coordinates: "17.3616°N, 78.4747°E",
        reportedBy: "You",
        reportedDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        images: [],
        contactInfo: newReport.contactInfo,
        authority: "Heritage Conservation Department"
      };
      setReports([report, ...reports]);
      setNewReport({ title: '', description: '', category: '', severity: '', location: '', contactInfo: '' });
      setShowReportForm(false);
    }
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[0];
  };

  const getSeverityColor = (severity: string) => {
    return severityLevels.find(level => level.id === severity)?.color || 'bg-gray-500';
  };

  const getStatusColor = (status: string) => {
    return statusTypes.find(type => type.id === status)?.color || 'bg-gray-500';
  };

  const filteredReports = reports.filter(report => 
    filterStatus === 'all' || report.status === filterStatus
  );

  return (
    <div className="min-h-screen bg-gradient-heritage p-6 mt-12 heritagev2">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('community')}
              className="mr-4 border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-heading text-3xl text-[var(--heritage-dark)]">Damage Reports</h1>
              <p className="font-ui text-[var(--heritage-brown)]">Help preserve our heritage</p>
            </div>
          </div>
          <Button
            onClick={() => setShowReportForm(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-ui"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Report Issue
          </Button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {statusTypes.map((status) => (
                  <div key={status.id}>
                    <div className={`w-12 h-12 ${status.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                      <span className="text-white font-heading">
                        {reports.filter(r => r.status === status.id).length}
                      </span>
                    </div>
                    <div className="font-ui text-xs text-[var(--heritage-brown)]">{status.name}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="glass border-[var(--heritage-brown)]/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <FileText className="w-5 h-5 text-[var(--heritage-brown)]" />
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={filterStatus === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('all')}
                    className={`font-ui ${
                      filterStatus === 'all'
                        ? 'bg-[var(--heritage-brown)] text-white'
                        : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                    }`}
                  >
                    All Reports
                  </Button>
                  {statusTypes.map((status) => (
                    <Button
                      key={status.id}
                      variant={filterStatus === status.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus(status.id)}
                      className={`font-ui ${
                        filterStatus === status.id
                          ? 'bg-[var(--heritage-brown)] text-white'
                          : 'border-[var(--heritage-brown)]/30 text-[var(--heritage-dark)] hover:bg-[var(--heritage-brown)]/10'
                      }`}
                    >
                      {status.name}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Report Form Modal */}
        {showReportForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-dark rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="font-heading text-xl text-white mb-6 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Report Monument Issue
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="font-ui text-white mb-2 block">Issue Title *</label>
                  <Input
                    placeholder="Brief description of the issue..."
                    value={newReport.title}
                    onChange={(e) => setNewReport({...newReport, title: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Detailed Description *</label>
                  <Textarea
                    placeholder="Provide detailed information about the issue, location, and potential risks..."
                    value={newReport.description}
                    onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Category *</label>
                  <select
                    value={newReport.category}
                    onChange={(e) => setNewReport({...newReport, category: e.target.value})}
                    className="glass border-white/30 text-white font-body w-full rounded-md p-2"
                  >
                    <option value="">Select issue category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id} className="text-black">
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Severity Level *</label>
                  <select
                    value={newReport.severity}
                    onChange={(e) => setNewReport({...newReport, severity: e.target.value})}
                    className="glass border-white/30 text-white font-body w-full rounded-md p-2"
                  >
                    <option value="">Select severity level</option>
                    {severityLevels.map((level) => (
                      <option key={level.id} value={level.id} className="text-black">
                        {level.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Specific Location</label>
                  <Input
                    placeholder="e.g., Eastern wall, main entrance, second floor..."
                    value={newReport.location}
                    onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                  />
                </div>

                <div>
                  <label className="font-ui text-white mb-2 block">Contact Information</label>
                  <Input
                    placeholder="Phone or email for follow-up (optional)"
                    value={newReport.contactInfo}
                    onChange={(e) => setNewReport({...newReport, contactInfo: e.target.value})}
                    className="glass border-white/30 text-white placeholder:text-white/60 font-body"
                  />
                </div>

                <Button variant="outline" className="w-full glass border-white/30 text-white hover:bg-white/20 font-ui">
                  <Camera className="w-4 h-4 mr-2" />
                  Add Photos (Optional)
                </Button>
              </div>

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowReportForm(false)}
                  className="flex-1 glass text-white border-white/30 hover:bg-white/20 font-ui"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitReport}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-ui"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Report
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Reports List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {filteredReports.map((report, index) => {
            const categoryInfo = getCategoryInfo(report.category);
            const CategoryIcon = categoryInfo.icon;
            
            return (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="glass border-[var(--heritage-brown)]/20 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 ${categoryInfo.color} rounded-full flex items-center justify-center`}>
                          <CategoryIcon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <CardTitle className="font-heading text-[var(--heritage-dark)] mb-2">
                            {report.title}
                          </CardTitle>
                          <div className="flex items-center space-x-4 text-sm text-[var(--heritage-brown)]">
                            <span className="flex items-center font-ui">
                              <User className="w-3 h-3 mr-1" />
                              {report.reportedBy}
                            </span>
                            <span className="flex items-center font-ui">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(report.reportedDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center font-ui">
                              <MapPin className="w-3 h-3 mr-1" />
                              {report.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge className={`${getStatusColor(report.status)} text-white font-ui text-xs`}>
                          {statusTypes.find(s => s.id === report.status)?.name}
                        </Badge>
                        <Badge className={`${getSeverityColor(report.severity)} text-white font-ui text-xs`}>
                          {severityLevels.find(s => s.id === report.severity)?.name}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="font-body text-[var(--heritage-dark)] mb-4">
                      {report.description}
                    </p>

                    {/* Images */}
                    {report.images.length > 0 && (
                      <div className="mb-4">
                        <div className="grid grid-cols-2 gap-2">
                          {report.images.map((image, imageIndex) => (
                            <div key={imageIndex} className="rounded-lg overflow-hidden">
                              <ImageWithFallback
                                src={image}
                                alt="Damage report evidence"
                                className="w-full h-32 object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Additional Info */}
                    <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span className="font-ui text-[var(--heritage-brown)]">Authority: </span>
                        <span className="font-body text-[var(--heritage-dark)]">{report.authority}</span>
                      </div>
                      {report.estimatedCost && (
                        <div>
                          <span className="font-ui text-[var(--heritage-brown)]">Est. Cost: </span>
                          <span className="font-body text-[var(--heritage-dark)]">{report.estimatedCost}</span>
                        </div>
                      )}
                      {report.contactInfo && (
                        <div>
                          <span className="font-ui text-[var(--heritage-brown)]">Contact: </span>
                          <span className="font-body text-[var(--heritage-dark)]">{report.contactInfo}</span>
                        </div>
                      )}
                      <div>
                        <span className="font-ui text-[var(--heritage-brown)]">Location: </span>
                        <span className="font-body text-[var(--heritage-dark)]">{report.coordinates}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--heritage-brown)]/20">
                      <div className="flex space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </Button>
                        {report.contactInfo && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[var(--heritage-brown)] hover:text-[var(--heritage-dark)] font-ui"
                          >
                            <Phone className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="font-ui text-xs">
                          ID: #{report.id.toString().padStart(4, '0')}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Emergency Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="glass border-red-500/20 bg-red-50/50">
            <CardHeader>
              <CardTitle className="font-heading text-[var(--heritage-dark)] flex items-center">
                <Zap className="w-5 h-5 mr-2 text-red-600" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-ui text-[var(--heritage-dark)]">Heritage Emergency</h4>
                  <p className="font-body text-[var(--heritage-brown)]">+91-40-2345-6789</p>
                </div>
                <div>
                  <h4 className="font-ui text-[var(--heritage-dark)]">Safety Hazards</h4>
                  <p className="font-body text-[var(--heritage-brown)]">+91-40-1234-5678</p>
                </div>
                <div>
                  <h4 className="font-ui text-[var(--heritage-dark)]">Municipal Authority</h4>
                  <p className="font-body text-[var(--heritage-brown)]">+91-40-9876-5432</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}