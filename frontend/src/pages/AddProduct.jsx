import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Upload, 
  Image as ImageIcon, 
  Video, 
  Plus, 
  X, 
  Leaf, 
  Package, 
  CheckCircle2,
  Loader2,
  AlertCircle
} from 'lucide-react';

export default function AddProduct() {
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      category: 'Vegetables',
      isOrganic: true
    }
  });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      alert("You can only upload up to 5 images.");
      return;
    }
    const newImages = files.map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));
    setImages([...images, ...newImages]);
  };

  const removeImage = (index) => {
    const updatedImages = [...images];
    URL.revokeObjectURL(updatedImages[index].url);
    updatedImages.splice(index, 1);
    setImages(updatedImages);
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => navigate('/dashboard/farmer'), 2000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-agro-green" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Product Listed!</h2>
          <p className="text-gray-500 mb-8 text-lg font-medium">Your fresh produce has been successfully added to the marketplace.</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin text-agro-green" />
            Redirecting to dashboard...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-10">
          <Link to="/dashboard/farmer" className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-500 hover:text-agro-green transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Add New Product</h1>
            <p className="text-gray-500 font-medium">Create a new listing for your fresh produce.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          {/* Basic Information */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Package className="h-6 w-6 text-agro-green" /> Basic Information
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Product Name</label>
                <input 
                  type="text" 
                  {...register("name", { required: "Product name is required" })}
                  placeholder="e.g. Fresh Organic Sun-Ripened Tomatoes"
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea 
                  rows="4"
                  {...register("description", { required: "Description is required" })}
                  placeholder="Describe the freshness, taste, and farming method..."
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all resize-none"
                ></textarea>
                {errors.description && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select 
                    {...register("category")}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all font-semibold text-gray-700"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Dairy & Eggs">Dairy & Eggs</option>
                    <option value="Pantry">Pantry</option>
                    <option value="Meat">Meat</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-100 mt-7">
                  <input 
                    type="checkbox" 
                    id="isOrganic"
                    {...register("isOrganic")}
                    className="w-5 h-5 text-agro-green border-gray-300 rounded focus:ring-agro-green"
                  />
                  <label htmlFor="isOrganic" className="flex items-center gap-2 text-sm font-bold text-agro-green cursor-pointer">
                    <Leaf className="h-4 w-4" /> This is an Organic Product
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Plus className="h-6 w-6 text-agro-green" /> Pricing & Inventory
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price ($)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                  <input 
                    type="number" 
                    step="0.01"
                    {...register("price", { required: "Price is required" })}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all font-black text-lg"
                  />
                </div>
                {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Quantity in Stock</label>
                <input 
                  type="number" 
                  {...register("quantity", { required: "Quantity is required" })}
                  placeholder="e.g. 50"
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all font-bold"
                />
                {errors.quantity && <p className="mt-1 text-xs text-red-500">{errors.quantity.message}</p>}
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Upload className="h-6 w-6 text-agro-green" /> Media Gallery
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Image Upload */}
              <div>
                <p className="block text-sm font-bold text-gray-700 mb-4">Product Images (Max 5)</p>
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 group">
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {images.length < 5 && (
                    <label className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 hover:border-agro-green hover:bg-green-50 transition-all cursor-pointer text-gray-400 hover:text-agro-green">
                      <ImageIcon className="h-6 w-6" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Add</span>
                      <input type="file" className="sr-only" accept="image/*" multiple onChange={handleImageUpload} />
                    </label>
                  )}
                </div>
              </div>

              {/* Video Upload */}
              <div>
                <p className="block text-sm font-bold text-gray-700 mb-4">Product Video (Optional)</p>
                <label className={`w-full h-24 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${video ? 'border-agro-green bg-green-50 text-agro-green' : 'border-gray-200 text-gray-400 hover:border-agro-green hover:bg-green-50 hover:text-agro-green'}`}>
                  <Video className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {video ? 'Change Video' : 'Add Video'}
                  </span>
                  <input 
                    type="file" 
                    className="sr-only" 
                    accept="video/*" 
                    onChange={(e) => setVideo(e.target.files[0])} 
                  />
                </label>
                {video && (
                  <p className="mt-2 text-xs font-bold text-agro-green flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> {video.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-agro-green text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-agro-dark transition-all shadow-xl shadow-agro-green/30 active:scale-95 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  Publishing Listing...
                </>
              ) : (
                'Publish Product'
              )}
            </button>
            <button 
              type="button"
              onClick={() => navigate('/dashboard/farmer')}
              className="px-8 bg-white text-gray-500 font-bold rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all active:scale-95"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
