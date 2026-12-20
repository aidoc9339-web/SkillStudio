@tool
extends EditorScript

# Select the direction explicitly. Use a fresh destination for each export.
const IMPORT := true
const JSON_PATH := "res://SkillRegression.json"
const RESOURCE_PATH := "res://SkillRegression.tres"
const OUTPUT_PATH := "res://SkillRegression-out.json"

func _run() -> void:
	var status: Error
	if IMPORT:
		if FileAccess.file_exists(RESOURCE_PATH):
			push_error("Choose a new resource path first")
			return
		var lab := SkillRegression.new()
		status = lab.load_spec(JSON_PATH)
		if status == OK:
			status = ResourceSaver.save(lab, RESOURCE_PATH)
	else:
		var lab := load(RESOURCE_PATH) as SkillRegression
		if not lab:
			push_error("Select a SkillRegression resource")
			return
		status = lab.export_spec(OUTPUT_PATH)
	print("SkillRegression transfer: ", error_string(status))
