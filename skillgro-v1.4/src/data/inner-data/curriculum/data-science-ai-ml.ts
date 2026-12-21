import type { CourseCurriculum } from "../InnerCourseData";

// From the Data Science AI/ML brochure; runs as 48 two-hour weekend lectures over 6 months (96 hours).
// Machine Learning and Deep Learning merge some paired lectures to stay at 10 topics or fewer.
const curriculum: CourseCurriculum = {
   "intro": "A 6-month weekend program that moves from Python, statistics and SQL through machine learning and deep learning to NLP and LLM applications built with LangChain and RAG.",
   "modules": [
      {
         "title": "Python Programming",
         "topics": [
            "Setup, Jupyter & core types",
            "Strings & operators",
            "Control flow, lists & tuples",
            "Dicts, sets & nested structures",
            "Functions",
            "Comprehensions & functional idioms",
            "Files & I/O",
            "Errors & exceptions",
            "Classes & OOP"
         ]
      },
      {
         "title": "Data Analysis & Visualisation",
         "topics": [
            "NumPy",
            "Pandas I: Series and DataFrames",
            "Pandas II: groupby, merge, pivot tables",
            "Matplotlib",
            "Seaborn & EDA"
         ]
      },
      {
         "title": "Mathematics & Statistics",
         "topics": [
            "Linear algebra I: vectors",
            "Linear algebra II: matrices",
            "Probability fundamentals",
            "Random variables & discrete distributions",
            "Continuous distributions & moments",
            "Descriptive statistics",
            "Sampling",
            "Hypothesis testing: t-tests and z-tests",
            "Chi-square tests and ANOVA",
            "Power & multiple testing"
         ]
      },
      {
         "title": "SQL for Data Science",
         "topics": [
            "Querying basics",
            "Aggregation",
            "Joins",
            "Window functions I",
            "Window functions II"
         ]
      },
      {
         "title": "Machine Learning",
         "topics": [
            "How machine learning works",
            "Linear regression, derived by hand",
            "Optimisation & regularisation",
            "Logistic regression, derived by hand",
            "KNN, naive Bayes, decision trees & SVM",
            "Bagging, boosting & stacking",
            "Clustering: k-means, DBSCAN, GMM",
            "Dimensionality reduction: PCA, t-SNE, UMAP",
            "Feature engineering & pipelines",
            "Imbalanced data"
         ]
      },
      {
         "title": "Deep Learning",
         "topics": [
            "Perceptron to MLP",
            "Backpropagation",
            "Optimisers & schedules",
            "Training deep networks",
            "Convolutional networks",
            "Modern CNNs",
            "Recurrent networks",
            "Seq2seq & attention",
            "Transformers"
         ]
      },
      {
         "title": "Natural Language Processing",
         "topics": [
            "Text preparation",
            "Classic text processing",
            "Vectorising text",
            "Subword tokenisation",
            "Word embeddings",
            "Semantic similarity"
         ]
      },
      {
         "title": "LLM Applications: LangChain & RAG",
         "topics": [
            "LLM fundamentals",
            "Prompt engineering",
            "LangChain",
            "Ingestion & chunking",
            "Vector stores & retrieval",
            "Evaluating RAG"
         ]
      }
   ]
};

export default curriculum;
