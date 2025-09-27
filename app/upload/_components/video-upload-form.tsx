'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Upload, 
  Video, 
  X, 
  PlayCircle, 
  ArrowLeft, 
  ArrowRight, 
  FileVideo,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface VideoUploadFormProps {
  data: any[];
  onUpdate: (data: any[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

interface VideoFile {
  id: string;
  file: File;
  title: string;
  description: string;
  thumbnail?: string;
  uploadProgress: number;
  uploadStatus: 'pending' | 'uploading' | 'completed' | 'error';
}

export default function VideoUploadForm({ data, onUpdate, onNext, onPrev }: VideoUploadFormProps) {
  const [videos, setVideos] = useState<VideoFile[]>(data || []);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    onUpdate(videos);
  }, [videos, onUpdate]);

  // Handle drag events
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleFiles = (fileList: FileList) => {
    const newVideos: VideoFile[] = [];
    
    Array.from(fileList).forEach((file) => {
      if (file.type.startsWith('video/')) {
        const videoId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        newVideos.push({
          id: videoId,
          file,
          title: '',
          description: '',
          uploadProgress: 0,
          uploadStatus: 'pending',
        });
      }
    });

    setVideos(prev => [...prev, ...newVideos]);
  };

  const removeVideo = (id: string) => {
    setVideos(prev => prev.filter(video => video.id !== id));
  };

  const updateVideoInfo = (id: string, field: string, value: string) => {
    setVideos(prev => prev.map(video => 
      video.id === id ? { ...video, [field]: value } : video
    ));
  };

  const simulateUpload = (id: string) => {
    setVideos(prev => prev.map(video => 
      video.id === id ? { ...video, uploadStatus: 'uploading' } : video
    ));

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setVideos(prev => prev.map(video => 
          video.id === id ? { 
            ...video, 
            uploadProgress: 100, 
            uploadStatus: 'completed' 
          } : video
        ));
      } else {
        setVideos(prev => prev.map(video => 
          video.id === id ? { ...video, uploadProgress: progress } : video
        ));
      }
    }, 200);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (videos.length === 0) {
      newErrors.videos = 'Please upload at least one video';
    }

    videos.forEach((video, index) => {
      if (!video.title.trim()) {
        newErrors[`title_${index}`] = 'Video title is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Upload Your Football Videos</h2>
        <p className="text-slate-600">
          Upload highlight reels, match footage, or training videos to showcase your skills.
          Accepted formats: MP4, MOV, AVI (max 100MB per file)
        </p>
      </div>

      {/* Upload Area */}
      <Card className={`border-2 border-dashed transition-colors ${
        dragActive ? 'border-field-green bg-field-green/5' : 'border-slate-300'
      }`}>
        <div
          className="p-8 text-center cursor-pointer"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('video-upload')?.click()}
        >
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            Drag and drop your videos here, or click to browse
          </h3>
          <p className="text-slate-500 mb-4">
            Support for MP4, MOV, AVI files up to 100MB each
          </p>
          <Button variant="outline">
            <FileVideo className="w-4 h-4 mr-2" />
            Choose Videos
          </Button>
          <input
            id="video-upload"
            type="file"
            multiple
            accept="video/*"
            className="hidden"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
        </div>
      </Card>

      {errors.videos && (
        <p className="text-red-500 text-sm flex items-center">
          <AlertCircle className="w-4 h-4 mr-1" />
          {errors.videos}
        </p>
      )}

      {/* Video List */}
      {videos.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Uploaded Videos ({videos.length})</h3>
          {videos.map((video, index) => (
            <Card key={video.id} className="p-4">
              <div className="flex items-start space-x-4">
                {/* Video Preview */}
                <div className="w-24 h-16 bg-slate-200 rounded flex items-center justify-center flex-shrink-0">
                  <PlayCircle className="w-6 h-6 text-slate-500" />
                </div>

                {/* Video Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-slate-500 mb-1">
                        {video.file.name} ({formatFileSize(video.file.size)})
                      </p>
                      
                      {/* Upload Progress */}
                      {video.uploadStatus === 'uploading' && (
                        <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                          <div 
                            className="bg-field-green h-2 rounded-full transition-all duration-300"
                            style={{ width: `${video.uploadProgress}%` }}
                          />
                        </div>
                      )}

                      {video.uploadStatus === 'completed' && (
                        <div className="flex items-center text-green-600 text-sm mb-2">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Upload completed
                        </div>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeVideo(video.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Video Title *
                      </label>
                      <Input
                        value={video.title}
                        onChange={(e) => updateVideoInfo(video.id, 'title', e.target.value)}
                        placeholder="e.g., Best Goals vs Tema United"
                        className={errors[`title_${index}`] ? 'border-red-500' : ''}
                      />
                      {errors[`title_${index}`] && (
                        <p className="text-red-500 text-sm mt-1">{errors[`title_${index}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Description (Optional)
                      </label>
                      <Input
                        value={video.description}
                        onChange={(e) => updateVideoInfo(video.id, 'description', e.target.value)}
                        placeholder="Brief description of the video"
                      />
                    </div>
                  </div>

                  {video.uploadStatus === 'pending' && (
                    <Button
                      size="sm"
                      onClick={() => simulateUpload(video.id)}
                      className="mt-2"
                    >
                      Start Upload
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Player Info
        </Button>

        <Button onClick={handleNext} disabled={videos.length === 0}>
          Continue to Review
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
