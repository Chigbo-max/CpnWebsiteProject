import { useState } from 'react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useCreateEventMutation } from '../../features/event/eventApi';

const initialState = {
  title: '',
  description: '',
  start_time: '',
  end_time: '',
  event_type: 'physical',
  location_address: '',
  location_map_url: '',
  virtual_link: '',
  rsvp: '',
  image: null,
};

const EventCreate = () => {
  const [form, setForm] = useState(initialState);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [createEvent] = useCreateEventMutation();

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setForm(f => ({ ...f, image: files[0] }));
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleTypeChange = (e) => {
    setForm(f => ({ ...f, event_type: e.target.value, location_address: '', location_map_url: '', virtual_link: '' }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.start_time || !form.end_time) {
      toast.error('Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('start_time', form.start_time);
      formData.append('end_time', form.end_time);
      formData.append('event_type', form.event_type);
      formData.append('rsvp', form.rsvp);

      if (form.event_type === 'physical') {
        formData.append('location_address', form.location_address);
        formData.append('location_map_url', form.location_map_url);
      } else {
        formData.append('virtual_link', form.virtual_link);
      }

      if (form.image) {
        formData.append('image', form.image);
      }

      await createEvent(formData).unwrap();
      toast.success('Event created successfully!');
      navigate('/admin/events');
    } catch (err) {
      console.error('Event creation error:', err);
      toast.error(err.data?.message || err.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 my-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Create New Event</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-semibold mb-1">Event Title</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold mb-1">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg min-h-[100px]" />
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block font-semibold mb-1">Start Date & Time</label>
            <input type="datetime-local" name="start_time" value={form.start_time} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div className="flex-1">
            <label className="block font-semibold mb-1">End Date & Time</label>
            <input type="datetime-local" name="end_time" value={form.end_time} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
        </div>
        <div>
          <label className="block font-semibold mb-1">Event Type</label>
          <select name="event_type" value={form.event_type} onChange={handleTypeChange} className="w-full px-4 py-2 border rounded-lg">
            <option value="physical">Physical</option>
            <option value="virtual">Virtual</option>
          </select>
        </div>
          <div>
              <label className="block font-semibold mb-1">Rsvp</label>
              <input type="url" name="rsvp" value={form.rsvp} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" />
          </div>
        {form.event_type === 'physical' ? (
          <>
            <div>
              <label className="block font-semibold mb-1">Location Address</label>
              <input type="text" name="location_address" value={form.location_address} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Google Map URL</label>
              <input type="url" name="location_map_url" value={form.location_map_url} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </>
        ) : (
          <div>
            <label className="block font-semibold mb-1">Virtual Meeting Link</label>
            <input type="url" name="virtual_link" value={form.virtual_link} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
        )}
        <div>
          <label className="block font-semibold mb-1">Event Image</label>
          <input type="file" accept="image/*" onChange={handleChange} className="w-full" />
          {imagePreview && <img src={imagePreview} alt="Preview" className="mt-2 w-40 h-40 object-cover rounded-lg border" />}
        </div>
        <button type="submit" disabled={loading} className="w-full bg-amber-600 text-white font-bold py-3 px-6 rounded-lg border-2 border-amber-600 transition-all duration-300 hover:bg-amber-700 hover:border-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50">
          {loading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default EventCreate; 