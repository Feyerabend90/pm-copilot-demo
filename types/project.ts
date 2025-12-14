import { Deliverable } from './deliverable';

export type Project = {
    id: string;
    name: string;
    description?: string;
    createdAt: Date;
    deliverables: Deliverable[];
};
