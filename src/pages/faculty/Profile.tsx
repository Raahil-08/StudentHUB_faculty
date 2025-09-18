import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Building, 
  GraduationCap, 
  Edit, 
  Save, 
  X,
  Camera,
  Key,
  Bell,
  Shield,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { currentFaculty, type Faculty } from '@/utils/mockData';

export default function Profile() {
  const [faculty, setFaculty] = useState<Faculty>(currentFaculty);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(faculty);
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: false,
    submissionAlerts: true
  });
  const { toast } = useToast();

  const handleSave = () => {
    setFaculty(editForm);
    setIsEditing(false);
    
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
      className: "animate-bounce-in"
    });
  };

  const handleCancel = () => {
    setEditForm(faculty);
    setIsEditing(false);
  };

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    
    toast({
      title: "Settings Updated",
      description: "Your notification preferences have been saved.",
    });
  };

  const stats = {
    totalReviewed: 156,
    approved: 132,
    rejected: 24,
    thisMonth: 18
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-primary rounded-lg">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Faculty Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information Card */}
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold">Personal Information</CardTitle>
              {!isEditing ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="hover:bg-primary hover:text-primary-foreground"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="bg-gradient-success hover:opacity-90"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancel}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              )}
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={faculty.avatar} alt={faculty.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                      {faculty.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                    >
                      <Camera className="w-3 h-3" />
                    </Button>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{faculty.name}</h3>
                  <p className="text-sm text-muted-foreground">{faculty.designation}</p>
                  <p className="text-sm text-muted-foreground">{faculty.department}</p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-muted/50 rounded-md text-sm">
                      {faculty.name}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-muted/50 rounded-md text-sm">
                      {faculty.email}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  {isEditing ? (
                    <Input
                      id="department"
                      value={editForm.department}
                      onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-muted/50 rounded-md text-sm">
                      {faculty.department}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="designation">Designation</Label>
                  {isEditing ? (
                    <Input
                      id="designation"
                      value={editForm.designation}
                      onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-muted/50 rounded-md text-sm">
                      {faculty.designation}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Preferences */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch
                  checked={notifications.emailNotifications}
                  onCheckedChange={() => handleNotificationChange('emailNotifications')}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Browser push notifications</p>
                </div>
                <Switch
                  checked={notifications.pushNotifications}
                  onCheckedChange={() => handleNotificationChange('pushNotifications')}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Weekly Digest</p>
                  <p className="text-sm text-muted-foreground">Summary of weekly activities</p>
                </div>
                <Switch
                  checked={notifications.weeklyDigest}
                  onCheckedChange={() => handleNotificationChange('weeklyDigest')}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Submission Alerts</p>
                  <p className="text-sm text-muted-foreground">Instant alerts for new suspicious submissions</p>
                </div>
                <Switch
                  checked={notifications.submissionAlerts}
                  onCheckedChange={() => handleNotificationChange('submissionAlerts')}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats & Quick Actions */}
        <div className="space-y-6">
          {/* Review Statistics */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Review Statistics</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Reviewed</span>
                  <span className="font-semibold text-lg">{stats.totalReviewed}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Approved</span>
                  <span className="font-semibold text-lg text-success">{stats.approved}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rejected</span>
                  <span className="font-semibold text-lg text-destructive">{stats.rejected}</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">This Month</span>
                  <span className="font-semibold text-lg text-primary">{stats.thisMonth}</span>
                </div>
              </motion.div>

              <div className="pt-2">
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-success h-2 rounded-full" 
                    style={{ width: `${(stats.approved / stats.totalReviewed) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <CheckCircle className="w-4 h-4 mr-2" />
                View Pending Reviews
              </Button>

              <Button variant="outline" className="w-full justify-start">
                <Mail className="w-4 h-4 mr-2" />
                Check Messages
              </Button>

              <Button variant="outline" className="w-full justify-start">
                <GraduationCap className="w-4 h-4 mr-2" />
                Download Reports
              </Button>

              <Button variant="outline" className="w-full justify-start">
                <Building className="w-4 h-4 mr-2" />
                Department Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-success">Account Status</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span className="font-medium">Active</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your account is active and all features are available.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}