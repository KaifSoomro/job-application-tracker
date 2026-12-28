import mongoose from "mongoose";

export interface JobApplication {
  _id: mongoose.Types.ObjectId;
  company: string;
  position: string;
  location?: string;
  status: string;
  notes?: string;
  salary?: string;
  jobUrl?: string;
  order: number;
  columnId: mongoose.Types.ObjectId;
  tags?: string[];
  description?: string;
}

export interface Column {
  _id: mongoose.Types.ObjectId;
  name: string;
  order: number;
  jobApplications: JobApplication[];
}

export interface Board {
  _id: mongoose.Types.ObjectId;
  name: string;
  columns: Column[];
}
