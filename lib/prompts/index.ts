import { DeliverableType } from "@/types/deliverable";
import { MARKET_RESEARCH_PROMPT } from './market-research';
import { PROBLEM_FRAMING_PROMPT } from './problem-framing';
import { PRD_PROMPT } from './prd';
import { USER_STORIES_PROMPT } from './user-stories';
import { PROTOTYPING_PROMPT } from './prototyping-prompt';
import { FEATURE_RELEASE_PROMPT } from './feature-release';

export {
    MARKET_RESEARCH_PROMPT,
    PROBLEM_FRAMING_PROMPT,
    PRD_PROMPT,
    USER_STORIES_PROMPT,
    PROTOTYPING_PROMPT,
    FEATURE_RELEASE_PROMPT
};

export const DEFAULT_PROMPTS: Record<DeliverableType, string> = {
    'market-research': MARKET_RESEARCH_PROMPT,
    'problem-framing': PROBLEM_FRAMING_PROMPT,
    'prd': PRD_PROMPT,
    'user-stories': USER_STORIES_PROMPT,
    'prototyping-prompt': PROTOTYPING_PROMPT,
    'feature-release': FEATURE_RELEASE_PROMPT,
};
