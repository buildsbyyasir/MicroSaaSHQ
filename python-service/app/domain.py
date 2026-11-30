from typing import Any

def _n(d,k):
    try:v=float(d[k])
    except (KeyError,TypeError,ValueError):raise ValueError(f"{k} must be a valid number.")
    if not 1<=v<=5:raise ValueError(f"{k} must be between 1 and 5.")
    return v

def run_tool(tool:str,data:dict[str,Any])->dict[str,Any]:
    if tool!="idea_validation_score":raise ValueError("Unknown tool.")
    names=["problemSeverity","marketSize","differentiation","willingnessToPay","competition"]
    vals={k:_n(data,k) for k in names}; adjusted=(vals["problemSeverity"]+vals["marketSize"]+vals["differentiation"]+vals["willingnessToPay"]+(6-vals["competition"]))/25*100
    return {"score":round(adjusted),"readiness":"Strong signal" if adjusted>=80 else "Needs validation" if adjusted>=60 else "Weak signal","dimensions":vals}

def run_analytics(action:str,data:dict[str,Any])->dict[str,Any]:
    if action!="keyword-clusters":raise ValueError("Unknown analytics action.")
    terms=[str(x).strip() for x in data.get("keywords",[]) if str(x).strip()]
    if not terms:raise ValueError("keywords must contain at least one non-empty term.")
    if len(terms) < 3:
        return {"clusters":[{"topic":"cluster-1","keywords":terms}],"method":"Small sample grouped together; provide at least three terms for TF-IDF clustering."}
    from sklearn.cluster import KMeans
    from sklearn.feature_extraction.text import TfidfVectorizer
    import math
    matrix=TfidfVectorizer(ngram_range=(1,2),stop_words="english").fit_transform(terms)
    cluster_count=max(2,min(5,round(math.sqrt(len(terms)/2))))
    labels=KMeans(n_clusters=cluster_count,n_init=10,random_state=42).fit_predict(matrix)
    groups={}
    for term,label in zip(terms,labels): groups.setdefault(int(label),[]).append(term)
    return {"clusters":[{"topic":f"cluster-{key+1}","keywords":value} for key,value in sorted(groups.items())],"method":"TF-IDF vectors with deterministic KMeans grouping; validate clusters manually and use an external provider for search-volume/KD data."}
