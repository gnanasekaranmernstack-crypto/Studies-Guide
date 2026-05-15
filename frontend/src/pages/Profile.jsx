import { useState, useEffect } from 'react';
import api from '../api';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { User, Mail, Hash, Book, Building2, Phone, MapPin, Edit2, Save, X } from 'lucide-react';

const ProfileField = ({ icon: Icon, label, value, isEditing, onChange, name, type = 'text' }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2 text-secondary">
      <Icon className="w-4 h-4" />
      <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
    </div>
    {isEditing ? (
      <Input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        className="!py-1.5"
      />
    ) : (
      <p className="text-heading font-semibold ml-6">{value || 'Not Specified'}</p>
    )}
  </div>
);

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/admin/profile');
        setProfile(data);
        setFormData(data);
      } catch {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/admin/profile', formData);
      setProfile(data);
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch {
      toast.error('Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-secondary">Loading profile...</div>;

  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-border shadow-sm">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-primary/20">
            {profile.name?.[0]}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-heading">{profile.name}</h2>
            <p className="text-secondary flex items-center gap-2 mt-1">
              <Hash className="w-4 h-4" /> {profile.registerNumber}
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
              Admin User
            </span>
          </div>
        </div>
        <Button 
          variant={isEditing ? 'outline' : 'primary'}
          onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
          className="!rounded-xl"
        >
          {isEditing ? <><X size={18}/> Cancel</> : <><Edit2 size={18}/> Edit Profile</>}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Basic Information */}
        <div className="card space-y-6">
          <h3 className="text-lg font-bold border-b border-border pb-3">Basic Information</h3>
          <div className="grid gap-6">
            <ProfileField icon={User} label="Full Name" name="name" value={formData.name} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Mail} label="Email Address" name="email" value={formData.email} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Hash} label="Register Number" name="registerNumber" value={formData.registerNumber} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Book} label="Entry Type" name="entryType" value={formData.entryType} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Book} label="Department" name="department" value={formData.department} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Book} label="Batch Years" name="batchYears" value={formData.batchYears} isEditing={isEditing} onChange={handleChange} />
          </div>
        </div>

        {/* Academic Details */}
        <div className="card space-y-6">
          <h3 className="text-lg font-bold border-b border-border pb-3">Academic Details</h3>
          <div className="grid gap-6">
            <ProfileField icon={Book} label="Degree & Branch" name="degree" value={formData.degree} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Building2} label="University" name="university" value={formData.university} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Book} label="Regulation" name="regulation" value={formData.regulation} isEditing={isEditing} onChange={handleChange} />
          </div>
        </div>

        {/* College Information */}
        <div className="card space-y-6">
          <h3 className="text-lg font-bold border-b border-border pb-3">College Information</h3>
          <div className="grid gap-6">
            <ProfileField icon={Building2} label="Institution Name" name="institutionName" value={formData.institutionName} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={Hash} label="College Code" name="collegeCode" value={formData.collegeCode} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={MapPin} label="College Address" name="collegeAddress" value={formData.collegeAddress} isEditing={isEditing} onChange={handleChange} />
          </div>
        </div>

        {/* Personal & Contact */}
        <div className="card space-y-6">
          <h3 className="text-lg font-bold border-b border-border pb-3">Personal & Contact</h3>
          <div className="grid gap-6">
            <ProfileField icon={Phone} label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} isEditing={isEditing} onChange={handleChange} />
            <ProfileField icon={MapPin} label="Permanent Address" name="permanentAddress" value={formData.permanentAddress} isEditing={isEditing} onChange={handleChange} />
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-bottom-10">
          <Button 
            onClick={handleSave} 
            loading={saving}
            className="!py-4 !px-8 shadow-2xl scale-110"
          >
            <Save size={20} /> Save All Changes
          </Button>
        </div>
      )}
    </div>
  );
};

export default Profile;
