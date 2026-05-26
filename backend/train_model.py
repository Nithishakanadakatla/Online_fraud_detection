import os
import argparse
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import warnings

warnings.filterwarnings("ignore")

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# ==============================
# LOAD DATASET
# ==============================

parser = argparse.ArgumentParser(description="Train fraud detection model")
parser.add_argument("--fast", action="store_true", help="Use faster settings (sample data, fewer trees, no interactive plots)")
parser.add_argument("--sample-frac", type=float, default=0.1, help="When --fast, fraction of data to sample")
parser.add_argument("--show-plots", action="store_true", help="Show plots interactively (overrides --fast behaviour)")
args = parser.parse_args()

data_path = os.path.join("..", "dataset", "onlinefraud.csv")
df = pd.read_csv(data_path)

print("\n Dataset Loaded Successfully\n")

# ==============================
# DISPLAY BASIC INFO
# ==============================

print("First 5 Rows:\n")
print(df.head())

print("\n Dataset Shape:")
print(df.shape)

print("\n Dataset Info:\n")
print(df.info())

print("\n Null Values:\n")
print(df.isnull().sum())

# ==============================
# REMOVE NULL VALUES
# ==============================

df = df.dropna()

# If fast mode, sample a fraction to speed up development iterations
if args.fast:
    frac = float(args.sample_frac)
    if 0 < frac < 1:
        df = df.sample(frac=frac, random_state=42)
        print(f"\n Fast mode: sampled {frac * 100:.1f}% of the data -> {df.shape[0]} rows\n")

# ==============================
# DROP UNNECESSARY COLUMNS
# ==============================

# Remove name columns if present
columns_to_drop = ['nameOrig', 'nameDest', 'isFlaggedFraud']

for col in columns_to_drop:
    if col in df.columns:
        df.drop(col, axis=1, inplace=True)

# ==============================
# CONVERT CATEGORICAL TO NUMERIC
# ==============================

df = pd.get_dummies(df, columns=['type'], drop_first=True)

print("\n Columns After Encoding:\n")
print(df.columns)

# ==============================
# FEATURES AND TARGET
# ==============================

X = df.drop("isFraud", axis=1)
y = df["isFraud"]

# ==============================
# TRAIN TEST SPLIT
# ==============================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("\n Training Data Shape:", X_train.shape)
print("Testing Data Shape:", X_test.shape)

# ==============================
# TRAIN MODEL
# ==============================

print("\n Training Random Forest Model...\n")

# Configure model parameters; use faster/smaller model in --fast mode
if args.fast:
    n_estimators = 50
    max_depth = 10
    max_features = 'sqrt'
else:
    n_estimators = 100
    max_depth = None
    max_features = None

model = RandomForestClassifier(
    n_estimators=n_estimators,
    max_depth=max_depth,
    max_features=max_features,
    n_jobs=-1,
    random_state=42
)

model.fit(X_train, y_train)

print(" Model Training Completed\n")

# ==============================
# PREDICTION
# ==============================

y_pred = model.predict(X_test)

# ==============================
# EVALUATION
# ==============================

accuracy = accuracy_score(y_test, y_pred)

print(f"\n Model Accuracy: {accuracy * 100:.2f}%\n")

print("Classification Report:\n")
print(classification_report(y_test, y_pred))

# ==============================
# CONFUSION MATRIX
# ==============================

cm = confusion_matrix(y_test, y_pred)

plt.figure(figsize=(6, 5))

sns.heatmap(
    cm,
    annot=True,
    fmt='d',
    cmap='Blues'
)

plt.title("Confusion Matrix")
plt.xlabel("Predicted")
plt.ylabel("Actual")

plt.show()

# Save confusion matrix plot to file; avoid blocking in fast mode
plots_dir = os.path.join(os.path.dirname(__file__), "plots")
os.makedirs(plots_dir, exist_ok=True)
cm_plot_path = os.path.join(plots_dir, "confusion_matrix.png")
plt.savefig(cm_plot_path)
print(f" Confusion matrix saved to {cm_plot_path}")
if args.show_plots and not args.fast:
    plt.show()

# ==============================
# FEATURE IMPORTANCE
# ==============================

importance = model.feature_importances_

feature_names = X.columns

feature_df = pd.DataFrame({
    'Feature': feature_names,
    'Importance': importance
})

feature_df = feature_df.sort_values(
    by='Importance',
    ascending=False
)

print("\n Top Important Features:\n")
print(feature_df.head(10))

# Plot Feature Importance

plt.figure(figsize=(10, 6))

sns.barplot(
    x='Importance',
    y='Feature',
    data=feature_df.head(10)
)

plt.title("Top 10 Important Features")

# Save feature importance plot
fi_plot_path = os.path.join(plots_dir, "feature_importance.png")
plt.savefig(fi_plot_path)
print(f" Feature importance plot saved to {fi_plot_path}")
if args.show_plots and not args.fast:
    plt.show()

# ==============================
# SAVE MODEL
# ==============================

joblib.dump(model, "fraud_model.pkl")

print("\n Model Saved Successfully as fraud_model.pkl")

# ==============================
# SAVE FEATURE COLUMNS
# ==============================

joblib.dump(X.columns.tolist(), "model_columns.pkl")

print(" Model Columns Saved Successfully")

print("\n PROJECT COMPLETED SUCCESSFULLY ")